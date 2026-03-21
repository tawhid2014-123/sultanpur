"""
Django Admin Configuration
Sultanpur High School ERP — Beautiful & functional admin panel
"""

from django.contrib import admin
from django.utils.html import format_html
from django.db.models import Count
from .models import (
    SchoolClass, Teacher, Student, Notice,
    Exam, Subject, Result, Attendance,
    GalleryEvent, GalleryPhoto,
)

admin.site.site_header  = "সুলতানপুর উচ্চ বিদ্যালয় | Admin Panel"
admin.site.site_title   = "Sultanpur HS Admin"
admin.site.index_title  = "School Management System"


# ─── SchoolClass ─────────────────────────────────────────────────
@admin.register(SchoolClass)
class SchoolClassAdmin(admin.ModelAdmin):
    list_display  = ["name", "name_bn", "section", "class_teacher", "student_count"]
    search_fields = ["name", "name_bn"]

    def student_count(self, obj):
        return obj.students.filter(is_active=True).count()
    student_count.short_description = "Active Students"


# ─── Teacher ─────────────────────────────────────────────────────
@admin.register(Teacher)
class TeacherAdmin(admin.ModelAdmin):
    list_display   = ["photo_thumb", "full_name", "full_name_bn", "designation", "subject", "is_active", "order"]
    list_editable  = ["order", "is_active"]
    list_filter    = ["designation", "is_active"]
    search_fields  = ["full_name", "full_name_bn", "subject", "email"]
    ordering       = ["order"]

    def photo_thumb(self, obj):
        if obj.photo:
            return format_html('<img src="{}" width="40" height="40" style="border-radius:8px;object-fit:cover;" />', obj.photo.url)
        return "—"
    photo_thumb.short_description = "Photo"


# ─── Student ─────────────────────────────────────────────────────
@admin.register(Student)
class StudentAdmin(admin.ModelAdmin):
    list_display   = ["student_id", "full_name", "full_name_bn", "school_class", "roll_number", "gender", "is_active"]
    list_filter    = ["school_class", "gender", "is_active"]
    search_fields  = ["full_name", "full_name_bn", "student_id", "father_name"]
    list_editable  = ["is_active"]
    ordering       = ["school_class", "roll_number"]
    readonly_fields= ["created_at", "updated_at"]

    fieldsets = [
        ("Personal Info", {
            "fields": ["student_id", "full_name", "full_name_bn", "date_of_birth", "gender", "photo"]
        }),
        ("Academic Info", {
            "fields": ["school_class", "roll_number", "admission_date", "is_active"]
        }),
        ("Family & Contact", {
            "fields": ["father_name", "mother_name", "phone", "address"]
        }),
        ("Timestamps", {
            "fields": ["created_at", "updated_at"],
            "classes": ["collapse"],
        }),
    ]


# ─── Notice ───────────────────────────────────────────────────────
@admin.register(Notice)
class NoticeAdmin(admin.ModelAdmin):
    list_display    = ["title", "category_badge", "is_important", "is_published", "view_count", "published_at"]
    list_filter     = ["category", "is_important", "is_published"]
    list_editable   = ["is_important", "is_published"]
    search_fields   = ["title", "title_bn", "description"]
    prepopulated_fields = {"slug": ("title",)}
    ordering        = ["-published_at"]
    readonly_fields = ["slug", "view_count", "created_at", "updated_at"]

    fieldsets = [
        ("Content (English)", {
            "fields": ["title", "description"]
        }),
        ("Content (Bengali)", {
            "fields": ["title_bn", "description_bn"]
        }),
        ("Settings", {
            "fields": ["category", "pdf_file", "thumbnail", "slug", "is_important", "is_published", "published_by", "published_at"]
        }),
        ("Stats", {
            "fields": ["view_count", "created_at", "updated_at"],
            "classes": ["collapse"],
        }),
    ]

    def category_badge(self, obj):
        colors = {
            "academic":       "#0ea5e9",
            "administrative": "#8b5cf6",
            "events":         "#f59e0b",
            "results":        "#10b981",
        }
        color = colors.get(obj.category, "#6b7280")
        return format_html(
            '<span style="background:{bg};color:white;padding:2px 8px;border-radius:6px;font-size:11px;">{label}</span>',
            bg=color, label=obj.get_category_display()
        )
    category_badge.short_description = "Category"


# ─── Exam ─────────────────────────────────────────────────────────
@admin.register(Exam)
class ExamAdmin(admin.ModelAdmin):
    list_display = ["name", "exam_type", "school_class", "year", "start_date", "is_published"]
    list_filter  = ["exam_type", "year", "is_published"]
    list_editable= ["is_published"]
    search_fields= ["name"]
    ordering     = ["-year", "name"]


# ─── Subject ──────────────────────────────────────────────────────
@admin.register(Subject)
class SubjectAdmin(admin.ModelAdmin):
    list_display = ["name", "name_bn", "code", "full_marks", "pass_marks", "teacher"]
    search_fields= ["name", "code"]


# ─── Result ───────────────────────────────────────────────────────
@admin.register(Result)
class ResultAdmin(admin.ModelAdmin):
    list_display  = ["student", "exam", "subject", "marks", "grade", "gpa", "is_absent"]
    list_filter   = ["exam", "subject", "grade", "is_absent"]
    search_fields = ["student__full_name", "student__student_id"]
    ordering      = ["exam", "student__roll_number"]
    readonly_fields=["grade", "gpa"]


# ─── Attendance ───────────────────────────────────────────────────
@admin.register(Attendance)
class AttendanceAdmin(admin.ModelAdmin):
    list_display  = ["student", "date", "status_badge", "recorded_by"]
    list_filter   = ["status", "date"]
    search_fields = ["student__full_name"]
    ordering      = ["-date"]
    date_hierarchy= "date"

    def status_badge(self, obj):
        colors = {
            "present": "#10b981",
            "absent":  "#ef4444",
            "late":    "#f59e0b",
            "holiday": "#6b7280",
        }
        color = colors.get(obj.status, "#6b7280")
        return format_html(
            '<span style="color:{color};font-weight:600;">{label}</span>',
            color=color, label=obj.get_status_display()
        )
    status_badge.short_description = "Status"


# ─── Gallery ─────────────────────────────────────────────────────
class GalleryPhotoInline(admin.TabularInline):
    model      = GalleryPhoto
    extra      = 3
    fields     = ["image", "caption", "order"]

@admin.register(GalleryEvent)
class GalleryEventAdmin(admin.ModelAdmin):
    list_display        = ["title", "title_bn", "event_date", "photo_count"]
    search_fields       = ["title", "title_bn"]
    prepopulated_fields = {"slug": ("title",)}
    inlines             = [GalleryPhotoInline]

    def photo_count(self, obj):
        return obj.photos.count()
    photo_count.short_description = "Photos"
