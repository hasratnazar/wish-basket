"use server";
import { Resend } from "resend";

// You will get this key from resend.com
const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendEmail(formData: FormData) {
  const name = formData.get("name");
  const email = formData.get("email");
  const subject = formData.get("subject");
  const message = formData.get("message");

  try {
    await resend.emails.send({
      from: "Wish Basket Contact <onboarding@resend.dev>",
      to: "wishbasket.org@gmail.com", // Your receiving email
      subject: `New Message: ${subject}`,
      replyTo: email as string,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    });
    return { success: true };
  } catch (error) {
    return { success: false };
  }
}