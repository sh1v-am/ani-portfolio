from django.contrib import admin

from .models import ContactMessage, Education, Experience, Hobby, Language, Profile, Skill

admin.site.site_header = "Portfolio Admin"
admin.site.site_title = "Portfolio Admin"


@admin.register(Profile)
class ProfileAdmin(admin.ModelAdmin):
    list_display = ("name", "title", "email", "phone")
    fieldsets = (
        ("Hero", {"fields": ("name", "title", "subtitle", "photo", "resume")}),
        ("About", {"fields": ("about_summary", "about_text_1", "about_text_2", "roles_count",
                              "career_start", "leadership_text", "focus_text")}),
        ("Contact", {"fields": ("email", "phone", "linkedin", "github", "location")}),
    )

    def has_add_permission(self, request):
        return not Profile.objects.exists()  # homepage uses a single profile


class OrderedAdmin(admin.ModelAdmin):
    list_editable = ("order",)


@admin.register(Skill)
class SkillAdmin(OrderedAdmin):
    list_display = ("title", "icon", "order")


@admin.register(Experience)
class ExperienceAdmin(OrderedAdmin):
    list_display = ("job_title", "company", "duration", "order")
    search_fields = ("job_title", "company")


@admin.register(Education)
class EducationAdmin(OrderedAdmin):
    list_display = ("course", "institute", "duration", "order")


@admin.register(Language)
class LanguageAdmin(OrderedAdmin):
    list_display = ("name", "level", "order")


@admin.register(Hobby)
class HobbyAdmin(OrderedAdmin):
    list_display = ("name", "icon", "order")


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ("name", "email", "created", "is_read")
    list_filter = ("is_read", "created")
    list_editable = ("is_read",)
    search_fields = ("name", "email", "message")
    readonly_fields = ("name", "email", "message", "created")

    def has_add_permission(self, request):
        return False