"""Pobla la base de datos con datos de ejemplo para hacer una demo rapida."""
from datetime import date, timedelta

import models
from database import Base, SessionLocal, engine

Base.metadata.create_all(bind=engine)
db = SessionLocal()

if not db.query(models.Project).first():
    work = models.Project(name="Trabajo", color="#4f46e5")
    personal = models.Project(name="Personal", color="#16a34a")
    db.add_all([work, personal])
    db.commit()

    sample_tasks = [
        models.Task(
            title="Preparar entrevista tecnica",
            project_id=work.id,
            status=models.TaskStatus.in_progress,
            priority=models.TaskPriority.high,
            due_date=date.today() + timedelta(days=2),
        ),
        models.Task(
            title="Actualizar portafolio en GitHub",
            project_id=work.id,
            status=models.TaskStatus.pending,
            priority=models.TaskPriority.medium,
            due_date=date.today() + timedelta(days=5),
        ),
        models.Task(
            title="Repasar React Hooks",
            project_id=work.id,
            status=models.TaskStatus.done,
            priority=models.TaskPriority.medium,
        ),
        models.Task(
            title="Hacer mercado",
            project_id=personal.id,
            status=models.TaskStatus.pending,
            priority=models.TaskPriority.low,
            due_date=date.today() + timedelta(days=1),
        ),
    ]
    db.add_all(sample_tasks)
    db.commit()
    print("Datos de ejemplo creados.")
else:
    print("La base de datos ya tiene datos, no se modifico nada.")

db.close()
