from django import forms

from .models import ContactMessage


class ContactForm(forms.ModelForm):
    # Honeypot: real users never see or fill this; bots often do.
    website = forms.CharField(required=False, widget=forms.TextInput(
        attrs={"tabindex": "-1", "autocomplete": "off"}))

    class Meta:
        model = ContactMessage
        fields = ["name", "email", "message"]
        widgets = {
            "name": forms.TextInput(attrs={"placeholder": "Your name", "autocomplete": "name"}),
            "email": forms.EmailInput(attrs={"placeholder": "Your email", "autocomplete": "email"}),
            "message": forms.Textarea(attrs={"placeholder": "How can I help you?", "rows": 5}),
        }

    def clean_website(self):
        if self.cleaned_data.get("website"):
            raise forms.ValidationError("Spam detected.")
        return ""