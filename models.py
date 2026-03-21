"""
Sultanpur High School — Django Models
Full ERP Schema: Student · Teacher · Notice · Result · Attendance
Author: Tawhid Islam Tasin (Lead Developer)
"""

from django.db import models
from django.utils.text import slugify
from django.utils import timezone
import uuid


# ─── Helpers ─────────────────────────────────────────────────────
def notice_pdf_path(instance, filename):
    return f"notices/{instance.category}/{filename}"

def profile_photo_path(instance, filename):
    ext = filename.split(".")[-1]
    return f"profiles/{instance.__class__.__name__.lower()}/{uuid.uuid4()}.{ext}"


# ─── Class (Grade) ────────────────────────────────────────────────
class SchoolClass(models.Model):
    name        = models.CharField(max_length=50)          # e.g. "Class 10"
    name_bn     = models.CharField(max_length=50)          # বাংলা
    section     = models.CharField(max_length=10, blank=True)  # A, B, Science
    class_teacher = models.ForeignKey(
        "Teacher", on_delete=models.SET_NULL, null=True, blank=True,
        related_name="class_teacher_of"
    )

    class Meta:
        verbose_name = "School Class"
        ordering = ["name"]

    def __str__(self):
        return f"{self.name} {self.section}".strip()


# ─── Teacher ──────────────────────────────────────────────────────
class Teacher(models.Model):
    DESIGNATION_CHOICES = [
        ("headmaster",       "Head Master"),
        ("assistant_head",   "Assistant Head Master"),
        ("senior_teacher",   "Senior Teacher"),
        ("teacher",          "Teacher"),
        ("assistant_teacher","Assistant Teacher"),
    ]

    full_name      = models.CharField(max_length=150)
    full_name_bn   = models.CharField(max_length=150)
    designation    = models.CharField(max_length=30, choices=DESIGNATION_CHOICES, default="teacher")
    subject        = models.CharField(max_length=100)
    subject_bn     = models.CharField(max_length=100, blank=True)
    photo          = models.ImageField(upload_to=profile_photo_path, null=True, blank=True)
    phone          = models.CharField(max_length=15, blank=True)
    email          = models.EmailField(blank=True)
    joining_date   = models.DateField(null=True, blank=True)
    is_active      = models.BooleanField(default=True)
    order          = models.PositiveIntegerField(default=0, help_text="Display order")

    created_at     = models.DateTimeField(auto_now_add=True)
    updated_at     = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["order", "designation"]

    def __str__(self):
        return f"{self.full_name} ({self.subject})"


# ─── Student ──────────────────────────────────────────────────────
class Student(models.Model):
    GENDER_CHOICES = [("male", "Male"), ("female", "Female"), ("other", "Other")]

    student_id     = models.CharField(max_length=20, unique=True)   # e.g. SHS-2025-001
    full_name      = models.CharField(max_length=150)
    full_name_bn   = models.CharField(max_length=150, blank=True)
    father_name    = models.CharField(max_length=150)
    mother_name    = models.CharField(max_length=150)
    date_of_birth  = models.DateField()
    gender         = models.CharField(max_length=10, choices=GENDER_CHOICES)
    phone          = models.CharField(max_length=15, blank=True)
    photo          = models.ImageField(upload_to=profile_photo_path, null=True, blank=True)
    address        = models.TextField(blank=True)

    school_class   = models.ForeignKey(SchoolClass, on_delete=models.SET_NULL, null=True, related_name="students")
    roll_number    = models.PositiveIntegerField()

    admission_date = models.DateField(default=timezone.now)
    is_active      = models.BooleanField(default=True)

    created_at     = models.DateTimeField(auto_now_add=True)
    updated_at     = models.DateTimeField(auto_now=True)

    class Meta:
        ordering        = ["school_class", "roll_number"]
        unique_together = [("school_class", "roll_number")]

    def __str__(self):
        return f"{self.full_name} (Roll: {self.roll_number})"


# ─── Notice ───────────────────────────────────────────────────────
class Notice(models.Model):
    CATEGORY_CHOICES = [
        ("academic",       "Academic"),
        ("administrative", "Administrative"),
        ("events",         "Events"),
        ("results",        "Results"),
    ]

    title          = models.CharField(max_length=300)
    title_bn       = models.CharField(max_length=300)
    description    = models.TextField(blank=True)
    description_bn = models.TextField(blank=True)
    category       = models.CharField(max_length=20, choices=CATEGORY_CHOICES, default="academic", db_index=True)
    pdf_file       = models.FileField(upload_to=notice_pdf_path)
    thumbnail      = models.ImageField(upload_to="notices/thumbnails/", null=True, blank=True)
    slug           = models.SlugField(max_length=300, unique=True, blank=True, db_index=True)
    is_important   = models.BooleanField(default=False, db_index=True)
    view_count     = models.PositiveIntegerField(default=0)
    published_by   = models.ForeignKey(Teacher, on_delete=models.SET_NULL, null=True, related_name="notices")
    is_published   = models.BooleanField(default=True, db_index=True)

    published_at   = models.DateTimeField(default=timezone.now)
    created_at     = models.DateTimeField(auto_now_add=True)
    updated_at     = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-is_important", "-published_at"]
        indexes  = [
            models.Index(fields=["category", "is_published"]),
            models.Index(fields=["-published_at"]),
        ]

    def save(self, *args, **kwargs):
        if not self.slug:
            base_slug = slugify(self.title)
            slug = base_slug
            counter = 1
            while Notice.objects.filter(slug=slug).exclude(pk=self.pk).exists():
                slug = f"{base_slug}-{counter}"
                counter += 1
            self.slug = slug
        super().save(*args, **kwargs)

    def increment_view(self):
        Notice.objects.filter(pk=self.pk).update(view_count=models.F("view_count") + 1)

    def __str__(self):
        return self.title


# ─── Exam & Result ────────────────────────────────────────────────
class Exam(models.Model):
    EXAM_TYPE_CHOICES = [
        ("half_yearly", "Half Yearly"),
        ("annual",      "Annual"),
        ("test",        "Test Exam"),
        ("jsc",         "JSC"),
        ("ssc",         "SSC"),
    ]

    name        = models.CharField(max_length=100)
    exam_type   = models.CharField(max_length=20, choices=EXAM_TYPE_CHOICES)
    school_class= models.ForeignKey(SchoolClass, on_delete=models.CASCADE, related_name="exams")
    year        = models.PositiveIntegerField()
    start_date  = models.DateField()
    end_date    = models.DateField()
    is_published= models.BooleanField(default=False)

    created_at  = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-year", "name"]

    def __str__(self):
        return f"{self.name} ({self.year}) — {self.school_class}"


class Subject(models.Model):
    name        = models.CharField(max_length=100)
    name_bn     = models.CharField(max_length=100, blank=True)
    code        = models.CharField(max_length=10, unique=True)
    full_marks  = models.PositiveIntegerField(default=100)
    pass_marks  = models.PositiveIntegerField(default=33)
    teacher     = models.ForeignKey(Teacher, on_delete=models.SET_NULL, null=True, blank=True)

    def __str__(self):
        return f"{self.name} ({self.code})"


class Result(models.Model):
    GRADE_CHOICES = [
        ("A+", "A+ (GPA 5.00)"),
        ("A",  "A  (GPA 4.00)"),
        ("A-", "A- (GPA 3.50)"),
        ("B",  "B  (GPA 3.00)"),
        ("C",  "C  (GPA 2.00)"),
        ("D",  "D  (GPA 1.00)"),
        ("F",  "F  (Failed)"),
    ]

    student     = models.ForeignKey(Student, on_delete=models.CASCADE, related_name="results")
    exam        = models.ForeignKey(Exam,    on_delete=models.CASCADE, related_name="results")
    subject     = models.ForeignKey(Subject, on_delete=models.CASCADE)
    marks       = models.DecimalField(max_digits=5, decimal_places=2)
    grade       = models.CharField(max_length=2, choices=GRADE_CHOICES, blank=True)
    gpa         = models.DecimalField(max_digits=4, decimal_places=2, default=0.00)
    is_absent   = models.BooleanField(default=False)

    created_at  = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = [("student", "exam", "subject")]
        ordering        = ["student__roll_number"]

    def save(self, *args, **kwargs):
        if not self.is_absent:
            self.grade = self._calculate_grade(float(self.marks))
            self.gpa   = self._calculate_gpa(float(self.marks))
        super().save(*args, **kwargs)

    @staticmethod
    def _calculate_grade(marks: float) -> str:
        if marks >= 80: return "A+"
        if marks >= 70: return "A"
        if marks >= 60: return "A-"
        if marks >= 50: return "B"
        if marks >= 40: return "C"
        if marks >= 33: return "D"
        return "F"

    @staticmethod
    def _calculate_gpa(marks: float) -> float:
        if marks >= 80: return 5.00
        if marks >= 70: return 4.00
        if marks >= 60: return 3.50
        if marks >= 50: return 3.00
        if marks >= 40: return 2.00
        if marks >= 33: return 1.00
        return 0.00

    def __str__(self):
        return f"{self.student.full_name} — {self.subject.name}: {self.marks}"


# ─── Attendance ───────────────────────────────────────────────────
class Attendance(models.Model):
    STATUS_CHOICES = [
        ("present", "Present"),
        ("absent",  "Absent"),
        ("late",    "Late"),
        ("holiday", "Holiday"),
    ]

    student     = models.ForeignKey(Student, on_delete=models.CASCADE, related_name="attendances")
    date        = models.DateField(db_index=True)
    status      = models.CharField(max_length=10, choices=STATUS_CHOICES, default="present")
    recorded_by = models.ForeignKey(Teacher, on_delete=models.SET_NULL, null=True)
    note        = models.CharField(max_length=255, blank=True)

    created_at  = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = [("student", "date")]
        ordering        = ["-date"]

    def __str__(self):
        return f"{self.student.full_name} — {self.date}: {self.status}"


# ─── Gallery ─────────────────────────────────────────────────────
class GalleryEvent(models.Model):
    title       = models.CharField(max_length=200)
    title_bn    = models.CharField(max_length=200, blank=True)
    description = models.TextField(blank=True)
    event_date  = models.DateField()
    slug        = models.SlugField(unique=True, blank=True)

    created_at  = models.DateTimeField(auto_now_add=True)

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.title


class GalleryPhoto(models.Model):
    event       = models.ForeignKey(GalleryEvent, on_delete=models.CASCADE, related_name="photos")
    image       = models.ImageField(upload_to="gallery/%Y/%m/")
    caption     = models.CharField(max_length=300, blank=True)
    order       = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order"]
