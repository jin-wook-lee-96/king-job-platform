import requests
from bs4 import BeautifulSoup
import pandas as pd
from urllib.parse import urljoin
import time
import argparse
from datetime import datetime

# Configuration
BASE_URL = "https://www.gogane.kr/c/main.cgi?board=gi5"
ROOT_URL = "https://www.gogane.kr"

def get_soup(url):
    """Fetches the URL and returns a BeautifulSoup object."""
    try:
        response = requests.get(url)
        response.raise_for_status()
        # The site seems to use euc-kr or cp949 often, but requests usually detects utf-8 or similar.
        # Let's check apparent encoding but fallback to 'euc-kr' if needed as seen in the notebook.
        response.encoding = 'euc-kr' 
        return BeautifulSoup(response.text, 'html.parser')
    except Exception as e:
        print(f"Error fetching {url}: {e}")
        return None

import re

def parse_detail(url):
    """Parses the detail page to extract extended information."""
    soup = get_soup(url)
    if not soup:
        return {}
        
    details = {}
    
    try:
        # 1. Info Table Extraction
        info_table = None
        for table in soup.select("table"):
            if "시설명" in table.get_text():
                info_table = table
                break
        
        if info_table:
            for tr in info_table.select("tr"):
                cells = tr.select("td")
                for i, cell in enumerate(cells):
                    text = cell.get_text(strip=True)
                    if "시설명" in text and i+1 < len(cells):
                        details["상세_시설명"] = cells[i+1].get_text(strip=True)
                    elif "전화번호" in text and i+1 < len(cells):
                        details["상세_전화번호"] = cells[i+1].get_text(strip=True)
                    elif "주소" in text and i+1 < len(cells):
                         details["상세_주소"] = cells[i+1].get_text(strip=True)
        
        # 2. Detailed Content Extraction (Improved)
        # Identify the container for the body vs the header.
        # Structure: 
        # <table width="620">... 등록일 ... 조회 ...</table> (Metadata Header)
        # <table width="650"> ... (Main Wrapper)
        #   <tr> ... </tr>
        #   <tr> <td ... style="word-break:break-all"> REAL CONTENT </td> </tr>
        
        # Strategy:
        # Find the specific td with word-break:break-all style which typically contains the body.
        # OR: find the table with metadata, and exclude it.
        
        content_cell = soup.select_one('td[style*="word-break:break-all"]')
        
        if content_cell:
            # Check if there is a nested metadata table inside or before it.
            # Usually the metadata table is separate.
            # But the content cell might still contain the Title as text at the top.
            
            # Let's get the text.
            main_content = content_cell.get_text(separator="\n", strip=True)
            
            # Remove the title if it appears at the start?
            # User example: Title appearing again.
            # Usually the title in the body is just user-written.
            # We can try to strip lines that look like "Date: ... Views: ..." if they persist.
            
            # If the user says "Title + Date + Views" are collected, it means we were likely grabbing a parent container.
            # By targeting `td[style*="word-break:break-all"]`, we are likely deeper and might avoid the header table IF the header table is a sibling.
            # Inspection showed Metadata table (width 620) is often inside or before.
            
            # Let's try to be very specific:
            # If we select the cell with 'word-break:break-all', does it contain the header table?
            # If yes, we should decompose the header table `table[width="620"]`.
            
            # Decompose metadata table if it exists inside
            metadata_table = content_cell.find("table", attrs={"width": "620"})
            if metadata_table:
                metadata_table.decompose()
            
            # Also decompose the title if it's in a specific tag (e.g., top b tag inside content?)
            # The inspection showed just text.
            # Let's trust the `word-break:break-all` selector to be the body container.
            
            details["본문내용"] = content_cell.get_text(separator="\n", strip=True)[:3000]
            
        else:
            # Fallback: excluding known tables
            # Remove info table
            if info_table:
                info_table.decompose()
            
            # Remove metadata table (width=620 or contains '등록일')
            for t in soup.select('table'):
                if "등록일" in t.get_text() and "조회" in t.get_text():
                    t.decompose()

            details["본문내용"] = soup.get_text(separator="\n", strip=True)[:3000]

        # 3. Email Extraction
        # Extract from the cleaned content if possible, or usually from the raw content before cleaning
        # using the original soup text is safer for regex to catch everything.
        full_text_for_email = soup.get_text()
        emails = re.findall(r'[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}', full_text_for_email)
        details["이메일"] = ", ".join(list(set(emails))) if emails else "없음"
        
    except Exception as e:
        print(f"Error parsing detail {url}: {e}")
        
    return details

def parse_page(soup):
    """Parses a single page and returns a list of job dictionaries."""
    jobs = []
    
    rows = soup.select("tr")
    
    for row in rows:
        cells = row.select("td")
        if len(cells) < 6:
            continue
            
        try:
            title_cell = cells[2]
            link_tag = title_cell.find("a")
            
            if not link_tag:
                continue
                
            href = link_tag.get("href")
            if not href or "read.cgi" not in href:
                continue

            # Extract list data
            location = cells[0].get_text(strip=True)
            category = cells[1].get_text(strip=True)
            
            # FIX: Missing titles.
            # Previous logic: title = link_tag.get_text(strip=True)
            # This should have worked IF the text was inside <a>.
            # But maybe it was expecting <b> inside?
            # Actually, `link_tag.get_text(strip=True)` gets all text inside <a>, including nested <b>.
            # So "Missing" suggests `link_tag` was NOT found or empty?
            # Or maybe the structure is different?
            # Let's inspect the cells[2] content if title is empty.
            
            title = link_tag.get_text(strip=True)
            if not title:
                # Fallback: maybe the title is just the cell text?
                title = title_cell.get_text(strip=True)
            
            full_link = urljoin(ROOT_URL + "/c/", href)
            
            facility = cells[3].get_text(strip=True)
            experience = cells[4].get_text(strip=True)
            # date = cells[5].get_text(strip=True) 

            job = {
                "구인지역": location,
                "구인직종": category,
                "제목": title,
                "시설명": facility,
                "경력": experience,
                # "작성일": date,
                "링크": full_link
            }
            
            # --- Detail Page Parsing ---
            print(f"    Parsing detail: {title[:20]}...")
            detail_info = parse_detail(full_link)
            job.update(detail_info)
            # ---------------------------

            jobs.append(job)
            time.sleep(0.5) 
            
        except IndexError:
            continue
            
    return jobs

def crawl_jobs(max_pages=5):
    """Crawls job postings for a specified number of pages."""
    all_jobs = []
    current_url = BASE_URL
    
    print(f"Starting crawl for {max_pages} pages...")
    
    for page_num in range(1, max_pages + 1):
        print(f"Processing page {page_num}...")
        soup = get_soup(current_url)
        if not soup:
            break
            
        jobs = parse_page(soup)
        print(f"  Found {len(jobs)} jobs on page {page_num}.")
        all_jobs.extend(jobs)
        
        # Find next page link
        # Pagination links usually look like [1] [2] ... 
        # We need to find the link that corresponds to the NEXT page number or just the next link in the sequence.
        # Strategy: Look for all pagination links and find the one for (page_num + 1)
        # OR simply find the 'next' text if available, but numbers are more reliable here.
        
        # Inspecting pagination structure based on typical old-school boards:
        # Usually links with `number=XXXX`. The numbers might not be sequential page numbers but offsets/IDs.
        # However, typically there is a block of links like [1] [2] [3]. 
        # Let's try to find the link text matching the next page number.
        
        # NOTE: If 'number' is an offset ID, we can't guess it. We MUST find the link.
        next_page_link = None
        
        # Common pattern: bracketed numbers inside a specific container or just raw 'a' tags at bottom
        # Let's look for <a> tags with text == str(page_num + 1)
        # Or if the current page is '1', we look for '2'.
        
        # Adjust for "Next" button if available, but usually it's numbers [11] [12] ...
        
        pagination_links = soup.select("a[href*='number=']")
        found_next = False
        
        for link in pagination_links:
            text = link.get_text(strip=True).replace("[", "").replace("]", "")
            if text == str(page_num + 1):
                next_url = link.get("href")
                current_url = urljoin(BASE_URL, next_url)
                found_next = True
                break
        
        if not found_next:
            # Could be "Next" button or encoded differently.
            # Start trying to find "Next" or ">"
            for link in pagination_links:
                if "다음" in link.get_text() or ">" in link.get_text():
                     # This is risky if we are just on page 1 and > goes to page 11.
                     # But for small N, usually [1][2][3][4][5] are visible.
                     pass 
            
            print("  Could not find link for next page. Stopping.")
            break
        
        time.sleep(1) # Be polite
        
    return all_jobs

def main():
    parser = argparse.ArgumentParser(description="Crawl Gogane Job Postings")
    parser.add_argument("--pages", type=int, default=5, help="Number of pages to crawl")
    args = parser.parse_args()
    
    data = crawl_jobs(args.pages)
    
    if data:
        df = pd.DataFrame(data)
        filename = f"gogane_jobs_{datetime.now().strftime('%Y%m%d_%H%M%S')}.csv"
        df.to_csv(filename, index=False, encoding='utf-8-sig')
        print(f"Successfully saved {len(data)} jobs to {filename}")
    else:
        print("No data found.")

if __name__ == "__main__":
    main()
