const { Resend } = require("resend");

const resend = new Resend(process.env.RESEND_API_KEY);

const sendReminderEmail = async (userEmail, personName, occasion) => {
  try {
    const { data, error } = await resend.emails.send({
      from: "Floral AI <onboarding@resend.dev>",
      to: [userEmail],
      subject: `${personName}'s ${occasion} is approaching!`,
      html: `
        <h2>Hello!</h2>
        <p>${personName}'s ${occasion} is approaching.</p>
        <p>Open Floral AI and create a beautiful greeting card for them.</p>
        <p>Don't forget to make their special day memorable!</p>
        <br />
        <p>Regards,<br/>Floral AI Team</p>
      `,
    });

    if (error) {
      throw new Error(error.message);
    }

    return data;
  } catch (error) {
    console.error("Reminder email failed:", error.message);
    throw error;
  }
};

module.exports = sendReminderEmail;