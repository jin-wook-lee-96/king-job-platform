from sqlalchemy import Column, Integer, String, Text, DateTime
from datetime import datetime
from .database import Base

class Job(Base):
    __tablename__ = "jobs"

    id = Column(Integer, primary_key=True, index=True)
    # Basic Info
    region = Column(String, index=True)
    job_type = Column(String, index=True)
    title = Column(String, index=True)
    facility_name = Column(String)
    experience = Column(String)
    link = Column(String, unique=True) # Assuming link is unique per job post
    
    # Detailed Info
    detail_facility_name = Column(String, nullable=True)
    detail_address = Column(String, nullable=True)
    detail_phone = Column(String, nullable=True)
    body_content = Column(Text, nullable=True) # Use Text for longer content
    email = Column(String, nullable=True)
    
    # Metadata
    created_at = Column(DateTime, default=datetime.utcnow)
