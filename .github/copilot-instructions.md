# Copilot Instructions

- **Project Snapshot**: This repo currently contains a single notebook `Crawling.ipynb`; treat it as a prototype for web/data crawling experiments.
- **Notebook Format**: Edit notebooks as raw JSON; each cell needs `cell_type`, `metadata.language`, and `source` arrays. Preserve existing `metadata.id` on current cells; omit `id` for new cells so VS Code can assign one.
- **Language**: Use Python in new code cells unless the task explicitly needs markdown. Keep ASCII-only text unless an existing cell already uses other characters.
- **Cell Referencing**: When describing changes to the user, refer to cells by position (Cell 1, Cell 2, …), not internal IDs.
- **Adding Code Cells**: Prefer small, focused cells (imports/setup, scraping logic, parsing, output/prints) instead of one large block. Include brief comments only for non-obvious logic.
- **Dependencies**: If new packages are needed (e.g., `requests`, `beautifulsoup4`, `pandas`), install them explicitly in a setup cell and mention them in responses; avoid assuming availability.
- **Data Fetching**: For HTTP work, default to `requests` with reasonable timeouts and user-agent headers; centralize constants (URLs, headers) near the top of the notebook.
- **Parsing**: Prefer `BeautifulSoup` for HTML parsing and `json` for API responses; add lightweight helper functions only if reused.
- **IO & Paths**: Use workspace-relative paths; avoid hard-coding user-specific absolute paths.
- **Outputs**: Keep notebook outputs minimal (head of DataFrames, small samples) to avoid bloating the JSON.
- **Error Handling**: Surface clear messages in the notebook (e.g., print when a request fails) instead of silently passing.
- **Reproducibility**: Seed randomness if used; record key parameters (URL, query, date) in markdown or variables near the top.
- **Safety**: Do not include secrets or tokens in the notebook; load from environment variables if required.
- **Style**: Follow PEP 8 where practical; prefer explicit variable names for URLs, selectors, and parsed fields.
- **Saving Data**: If writing files, use CSV/JSON with UTF-8 encoding and document the output path in a markdown cell.
- **Review Before Save**: Avoid large refactors; keep the notebook linear and readable, with setup before execution cells.

Use these points when generating or modifying code so changes stay consistent and lightweight for this prototype notebook.