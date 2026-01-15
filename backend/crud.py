from sqlalchemy.orm import Session
from . import models, schemas

def get_jobs(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.Job).offset(skip).limit(limit).all()

def create_job(db: Session, job: schemas.JobCreate):
    # Check if job with same link exists
    existing_job = db.query(models.Job).filter(models.Job.link == job.link).first()
    if existing_job:
        return existing_job
        
    db_job = models.Job(
        region=job.region,
        job_type=job.job_type,
        title=job.title,
        facility_name=job.facility_name,
        experience=job.experience,
        link=job.link,
        detail_facility_name=job.detail_facility_name,
        detail_address=job.detail_address,
        detail_phone=job.detail_phone,
        body_content=job.body_content,
        email=job.email
    )
    db.add(db_job)
    db.commit()
    db.refresh(db_job)
    return db_job
