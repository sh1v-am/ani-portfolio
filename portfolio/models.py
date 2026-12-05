from django.core.validators import FileExtensionValidator, RegexValidator
from django.db import models

phone_validator = RegexValidator(r"^\d{10}$", "Enter a 10-digit number without +91 or spaces.")


class Profile(models.Model):
    # Hero
    name = models.CharField(max_length=100)
    title = models.CharField(max_length=150, help_text="e.g. Relationship Manager")
    subtitle = models.TextField(blank=True, help_text="Short line shown under your name")
    photo = models.ImageField(upload_to="profile/", blank=True,
                              help_text="Transparent PNG works best. Leave empty to use the static default.")
    resume = models.FileField(upload_to="resume/", blank=True,
                              validators=[FileExtensionValidator(["pdf"])],
                              help_text="PDF only. Leave empty to use the static default.")

    # About
    about_summary = models.TextField(blank=True, help_text="One-line intro under the About heading")
    about_text_1 = models.TextField()
    about_text_2 = models.TextField(blank=True)
    roles_count = models.CharField(max_length=20, default="3+")
    career_start = models.CharField(max_length=20, help_text="e.g. 2019")
    leadership_text = models.CharField(max_length=50, default="Team Lead")
    focus_text = models.CharField(max_length=50, default="Client First")

    # Contact
    email = models.EmailField()
    phone = models.CharField(max_length=10, validators=[phone_validator],
                             help_text="10 digits only. Used for call and WhatsApp links.")
    linkedin = models.URLField(blank=True)
    github = models.URLField(blank=True)
    location = models.CharField(max_length=200, blank=True)

    def __str__(self):
        return self.name


class OrderedModel(models.Model):
    order = models.PositiveSmallIntegerField(default=0, help_text="Lower numbers show first")

    class Meta:
        abstract = True
        ordering = ["order", "id"]


class Skill(OrderedModel):
    icon = models.CharField(max_length=60, default="fas fa-star",
                            help_text="Font Awesome classes, e.g. fas fa-handshake")
    title = models.CharField(max_length=100)
    description = models.TextField()

    def __str__(self):
        return self.title


class Experience(OrderedModel):
    job_title = models.CharField(max_length=150)
    company = models.CharField(max_length=150)
    duration = models.CharField(max_length=60, help_text="e.g. Jan 2022 - Present")
    description = models.TextField()

    def __str__(self):
        return f"{self.job_title} at {self.company}"


class Education(OrderedModel):
    duration = models.CharField(max_length=60, help_text="e.g. 2016 - 2019")
    institute = models.CharField(max_length=200)
    course = models.CharField(max_length=200)
    description = models.TextField(blank=True)

    class Meta(OrderedModel.Meta):
        verbose_name_plural = "Education"

    def __str__(self):
        return f"{self.course} - {self.institute}"


class Language(OrderedModel):
    name = models.CharField(max_length=60)
    level = models.CharField(max_length=60, help_text="e.g. Fluent, Native")

    def __str__(self):
        return f"{self.name} ({self.level})"


class Hobby(OrderedModel):
    icon = models.CharField(max_length=60, default="fas fa-heart",
                            help_text="Font Awesome classes, e.g. fas fa-book")
    name = models.CharField(max_length=60)

    class Meta(OrderedModel.Meta):
        verbose_name_plural = "Hobbies"

    def __str__(self):
        return self.name


class ContactMessage(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    message = models.TextField(max_length=2000)
    is_read = models.BooleanField(default=False)
    created = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created"]

    def __str__(self):
        return f"{self.name} <{self.email}>"


class Projects(OrderedModel):

    title = models.CharField(max_length=150)

    icon = models.CharField(
        max_length=60,
        default="fas fa-code",
        help_text="Font Awesome class, e.g. fas fa-laptop-code"
    )

    short_description = models.CharField(
        max_length=250,
        blank=True,
        help_text="Short description displayed on project cards."
    )

    description = models.TextField(
        help_text="Detailed project overview."
    )

    image = models.ImageField(
        upload_to="projects/",
        blank=True,
        null=True,
        help_text="Upload a project screenshot or thumbnail."
    )

    technologies = models.CharField(
        max_length=300,
        blank=True,
        help_text="Comma-separated: Python, Django, MySQL"
    )

    project_url = models.URLField(
        blank=True,
        help_text="Live project URL."
    )

    github_url = models.URLField(
        blank=True,
        help_text="GitHub repository URL."
    )

    featured = models.BooleanField(
        default=False,
        help_text="Mark this project as featured."
    )

    class Meta(OrderedModel.Meta):
        verbose_name = "Project"
        verbose_name_plural = "Projects"

    def __str__(self):
        return self.title
