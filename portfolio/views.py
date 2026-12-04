from django.contrib import messages
from django.shortcuts import redirect, render
from django.urls import reverse

from .forms import ContactForm
from .models import Education, Experience, Hobby, Language, Profile, Skill


def home(request):
    if request.method == "POST":
        form = ContactForm(request.POST)
        if form.is_valid():
            form.save()
            messages.success(request, "Thank you! Your message has been sent. I will reply soon.")
            return redirect(f"{reverse('home')}#contact")
        messages.error(request, "Please fix the errors in the form and try again.")
    else:
        form = ContactForm()

    context = {
        "profile": Profile.objects.first(),
        "skills": Skill.objects.all(),
        "experiences": Experience.objects.all(),
        "educations": Education.objects.all(),
        "languages": Language.objects.all(),
        "hobbies": Hobby.objects.all(),
        "form": form,
    }
    return render(request, "index.html", context)