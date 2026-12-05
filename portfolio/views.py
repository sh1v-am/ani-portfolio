from django.contrib import messages
from django.shortcuts import redirect, render
from django.urls import reverse

from .models import (
    Education,
    Experience,
    Hobby,
    Language,
    Profile,
    Skill,
    Projects,
)


def home(request):
    # Fetch projects
    projects = Projects.objects.all()

    # Prepare technology tags
    for project in projects:

        project.technology_list = [
            technology.strip()
            for technology in project.technologies.split(",")
            if technology.strip()
        ]

    context = {
        "profile": Profile.objects.first(),
        "skills": Skill.objects.all(),
        "projects": projects,
        "experiences": Experience.objects.all(),
        "educations": Education.objects.all(),
        "languages": Language.objects.all(),
        "hobbies": Hobby.objects.all(),
    }

    return render(request, "index.html", context)
