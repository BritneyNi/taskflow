from datetime import datetime, date
from typing import Optional

from sqlalchemy.orm import Session

import models
import schemas


# ---- Projects ----

def list_projects(db: Session):
    return db.query(models.Project).order_by(models.Project.created_at).all()


def create_project(db: Session, project: schemas.ProjectCreate):
    db_project = models.Project(name=project.name, color=project.color)
    db.add(db_project)
    db.commit()
    db.refresh(db_project)
    return db_project


def delete_project(db: Session, project_id: int):
    db_project = db.query(models.Project).filter(models.Project.id == project_id).first()
    if db_project:
        db.delete(db_project)
        db.commit()
    return db_project


# ---- Tasks ----

def list_tasks(db: Session, project_id: Optional[int] = None, status: Optional[str] = None):
    query = db.query(models.Task)
    if project_id is not None:
        query = query.filter(models.Task.project_id == project_id)
    if status is not None:
        query = query.filter(models.Task.status == status)
    return query.order_by(models.Task.created_at.desc()).all()


def get_task(db: Session, task_id: int):
    return db.query(models.Task).filter(models.Task.id == task_id).first()


def create_task(db: Session, task: schemas.TaskCreate):
    db_task = models.Task(**task.model_dump())
    db.add(db_task)
    db.commit()
    db.refresh(db_task)
    return db_task


def update_task(db: Session, task_id: int, task: schemas.TaskUpdate):
    db_task = get_task(db, task_id)
    if not db_task:
        return None

    update_data = task.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_task, field, value)

    if update_data.get("status") == models.TaskStatus.done and db_task.completed_at is None:
        db_task.completed_at = datetime.utcnow()
    elif update_data.get("status") in (models.TaskStatus.pending, models.TaskStatus.in_progress):
        db_task.completed_at = None

    db.commit()
    db.refresh(db_task)
    return db_task


def delete_task(db: Session, task_id: int):
    db_task = get_task(db, task_id)
    if db_task:
        db.delete(db_task)
        db.commit()
    return db_task


def get_stats(db: Session):
    tasks = db.query(models.Task).all()
    total = len(tasks)
    pending = sum(1 for t in tasks if t.status == models.TaskStatus.pending)
    in_progress = sum(1 for t in tasks if t.status == models.TaskStatus.in_progress)
    done = sum(1 for t in tasks if t.status == models.TaskStatus.done)
    today = date.today()
    overdue = sum(
        1 for t in tasks
        if t.due_date and t.due_date < today and t.status != models.TaskStatus.done
    )
    completion_rate = round((done / total) * 100, 1) if total else 0.0

    return schemas.StatsOut(
        total=total,
        pending=pending,
        in_progress=in_progress,
        done=done,
        overdue=overdue,
        completion_rate=completion_rate,
    )
