import pandas as pd
from sqlalchemy.orm import Session
from .database import SessionLocal, engine
from . import models
import glob
import os
import sys

def import_csv_data(csv_path: str):
    # Ensure tables exist
    models.Base.metadata.create_all(bind=engine)
    
    db = SessionLocal()
    try:
        print(f"Reading CSV from: {csv_path}")
        df = pd.read_csv(csv_path)
        
        # Replace NaN with None/Empty string
        df = df.where(pd.notnull(df), None)
        
        # Deduplicate by link within CSV
        df.drop_duplicates(subset=["링크"], inplace=True)
        
        count = 0
        for index, row in df.iterrows():
            try:
                # Check for existing
                link = row.get("링크")
                if not link or pd.isna(link):
                    continue
                    
                existing = db.query(models.Job).filter(models.Job.link == link).first()
                if existing:
                    continue

                # Basic validation for required fields
                if not row.get("제목"): # Title is critical
                    continue

                job = models.Job(
                    region=row.get("구인지역") or "",
                    job_type=row.get("구인직종") or "",
                    title=row.get("제목") or "",
                    facility_name=row.get("시설명") or "",
                    experience=row.get("경력") or "",
                    link=link,
                    detail_facility_name=row.get("상세_시설명"),
                    detail_address=row.get("상세_주소"),
                    detail_phone=row.get("상세_전화번호"),
                    body_content=row.get("본문내용"),
                    email=row.get("이메일")
                )
                db.add(job)
                count += 1
            except Exception as e:
                print(f"Skipping row {index} due to error: {e}")
                continue
            
        db.commit()
        print(f"Successfully imported {count} new jobs.")
        
    except Exception as e:
        print(f"Error during import: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    # Find the latest CSV file in the parent directory
    # Looking for files like 'gogane_jobs_*.csv' in the parent folder or user root
    # Current script is inside 'backend', so '..' takes us to project root
    
    project_root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    pattern = os.path.join(project_root, "crawler", "gogane_jobs_*.csv")
    
    files = glob.glob(pattern)
    files.sort(key=os.path.getmtime, reverse=True)
    
    if not files:
        # Fallback check if user put it inside backend? (Unlikely but check)
        print("No CSV files found matching 'gogane_jobs_*.csv' in project root.")
        sys.exit(1)
        
    latest_file = files[0]
    import_csv_data(latest_file)
