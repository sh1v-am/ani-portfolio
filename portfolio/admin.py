from django.contrib import admin

from .models import (
    Education,
    Experience,
    Hobby,
    Language,
    Profile,
    Skill,
    Projects,
)

admin.site.site_header = "Portfolio Admin"
admin.site.site_title = "Portfolio Admin"
admin.site.index_title = "Manage Your Portfolio"


@admin.register(Profile)
class ProfileAdmin(admin.ModelAdmin):

    list_display = ("name", "title", "email", "phone")

    fieldsets = (
        ("Hero", {
            "fields": ("name", "title", "subtitle", "photo", "resume")
        }),
        ("About", {
            "fields": (
                "about_summary",
                "about_text_1",
                "about_text_2",
                "roles_count",
                "career_start",
                "leadership_text",
                "focus_text",
            )
        }),
        ("Contact", {
            "fields": (
                "email",
                "phone",
                "linkedin",
                "github",
                "location",
            )
        }),
    )

    def has_add_permission(self, request):
        return not Profile.objects.exists()


class OrderedAdmin(admin.ModelAdmin):
    list_editable = ("order",)


@admin.register(Skill)
class SkillAdmin(OrderedAdmin):
    list_display = ("title", "icon", "order")
    search_fields = ("title",)


@admin.register(Experience)
class ExperienceAdmin(OrderedAdmin):
    list_display = ("job_title", "company", "duration", "order")
    search_fields = ("job_title", "company")


@admin.register(Education)
class EducationAdmin(OrderedAdmin):
    list_display = ("course", "institute", "duration", "order")
    search_fields = ("course", "institute")


@admin.register(Language)
class LanguageAdmin(OrderedAdmin):
    list_display = ("name", "level", "order")


@admin.register(Hobby)
class HobbyAdmin(OrderedAdmin):
    list_display = ("name", "icon", "order")


@admin.register(Projects)
class ProjectsAdmin(OrderedAdmin):

    list_display = (
        "title",
        "featured",
        "order",
    )

    list_filter = ("featured",)
    list_editable = ("featured", "order")
    search_fields = ("title", "description", "technologies")

    fieldsets = (
        ("Project Information", {
            "fields": (
                "title",
                "icon",
                "short_description",
                "description",
                "image",
            )
        }),
        ("Technologies", {
            "fields": ("technologies",)
        }),
        ("Project Links", {
            "fields": (
                "project_url",
                "github_url",
            )
        }),
        ("Display Settings", {
            "fields": (
                "featured",
                "order",
            )
        }),
    )

