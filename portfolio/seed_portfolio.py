from django.core.management.base import BaseCommand

from portfolio.models import Education, Experience, Hobby, Language, Profile, Skill


class Command(BaseCommand):
    help = "Create sample portfolio content so the homepage works immediately. Edit it in /admin/."

    def handle(self, *args, **options):
        if Profile.objects.exists():
            self.stdout.write(self.style.WARNING("Profile already exists. Nothing changed."))
            return

        Profile.objects.create(
            name="Your Name", title="Relationship Manager",
            subtitle="Helping clients with loans, sales support and trusted long-term relationships.",
            about_summary="Practical experience in relationship management, sales support and team leadership.",
            about_text_1="Write a short paragraph about yourself here.",
            about_text_2="Add a second paragraph if you like.",
            roles_count="3+", career_start="2019", leadership_text="Team Lead", focus_text="Client First",
            email="you@example.com", phone="9999999999",
            linkedin="https://www.linkedin.com/", location="India",
        )
        for i, (icon, title, desc) in enumerate([
            ("fas fa-handshake", "Relationship Management", "Building long-term client trust."),
            ("fas fa-chart-line", "Sales Support", "Helping teams reach and beat targets."),
            ("fas fa-file-invoice-dollar", "Loan Processing", "Accurate, compliant documentation."),
            ("fas fa-users", "Team Leadership", "Guiding and motivating teams."),
        ]):
            Skill.objects.create(icon=icon, title=title, description=desc, order=i)
        Experience.objects.create(job_title="Relationship Manager", company="Company Name",
                                  duration="2022 - Present", description="Describe your responsibilities.", order=0)
        Education.objects.create(duration="2016 - 2019", institute="University Name",
                                 course="Bachelor's Degree", order=0)
        Language.objects.create(name="English", level="Fluent", order=0)
        Language.objects.create(name="Hindi", level="Native", order=1)
        for i, (icon, name) in enumerate([("fas fa-book", "Reading"), ("fas fa-music", "Music"),
                                          ("fas fa-plane", "Travel")]):
            Hobby.objects.create(icon=icon, name=name, order=i)
        self.stdout.write(self.style.SUCCESS("Sample data created. Edit it in /admin/."))