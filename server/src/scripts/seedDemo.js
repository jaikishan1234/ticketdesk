import "dotenv/config";
import bcrypt from "bcrypt";
import mongoose from "mongoose";

import connectDB from "../config/db.js";
import User from "../models/user.model.js";
import Ticket from "../models/ticket.model.js";

// Demo-only credentials for fictional accounts. Never use these for real users.
const DEMO_PASSWORD = "TicketDesk@Demo123";

const DEMO_USERS = [
    { name: "Alex Morgan", email: "alex@ticketdesk.example" },
    { name: "Sarah Chen", email: "sarah@ticketdesk.example" },
    { name: "James Wilson", email: "james@ticketdesk.example" }
];

const DEMO_TICKETS = [
    {
        creatorEmail: "alex@ticketdesk.example",
        title: "Cannot log in after password reset",
        description:
            "I reset my password yesterday, but the new password is rejected on the sign-in page and I am locked out of my account. Please check whether the reset actually completed.",
        priority: "High",
        status: "Open"
    },
    {
        creatorEmail: "alex@ticketdesk.example",
        title: "Email notifications not arriving",
        description:
            "I have not received any ticket update emails for the past three days. My notification settings are enabled and the address on file is correct, so I suspect delivery is failing somewhere.",
        priority: "Medium",
        status: "In Progress"
    },
    {
        creatorEmail: "alex@ticketdesk.example",
        title: "Dashboard widgets fail to load",
        description:
            "The dashboard shows an error placeholder instead of the summary cards and recent activity list. The problem started this morning and happens on every refresh in both Chrome and Edge.",
        priority: "High",
        status: "In Progress"
    },
    {
        creatorEmail: "alex@ticketdesk.example",
        title: "Billing invoice shows wrong company name",
        description:
            "Our latest invoice lists the old company name even though I updated the billing profile last month. Please confirm the account records are correct for the next billing cycle.",
        priority: "Low",
        status: "Resolved"
    },
    {
        creatorEmail: "alex@ticketdesk.example",
        title: "Profile photo upload fails on mobile",
        description:
            "Uploading a new profile photo from my phone fails with a generic error, while the same file works on desktop. The image is a normal JPEG under 2 MB.",
        priority: "Medium",
        status: "Resolved"
    },
    {
        creatorEmail: "sarah@ticketdesk.example",
        title: "Two-factor authentication code never arrives",
        description:
            "I enabled two-factor authentication last week, but the verification code does not arrive by email or SMS, so I cannot finish signing in from a new device. Please help me regain access.",
        priority: "High",
        status: "Open"
    },
    {
        creatorEmail: "sarah@ticketdesk.example",
        title: "Password reset email lands in spam",
        description:
            "Password reset messages are consistently filtered into my spam folder, which makes the reset flow unreliable. Could you review the sending domain and message headers?",
        priority: "Medium",
        status: "Open"
    },
    {
        creatorEmail: "sarah@ticketdesk.example",
        title: "Report export produces empty file",
        description:
            "Exporting the monthly ticket report downloads a CSV that only contains headers. The report shows data on screen, so the export step appears to be dropping the rows.",
        priority: "High",
        status: "Resolved"
    },
    {
        creatorEmail: "sarah@ticketdesk.example",
        title: "Notification bell keeps showing unread count",
        description:
            "The notification bell still displays a red badge after I open every notification. Reloading the page clears it for a moment before the count returns.",
        priority: "Low",
        status: "In Progress"
    },
    {
        creatorEmail: "sarah@ticketdesk.example",
        title: "Update billing email address",
        description:
            "I need the invoice recipient address changed to our finance team's mailbox. The billing page does not seem to accept the new address, so please update it on the account.",
        priority: "Low",
        status: "Resolved"
    },
    {
        creatorEmail: "james@ticketdesk.example",
        title: "Account locked after failed login attempts",
        description:
            "My account was locked after I mistyped my password several times while travelling. I have not received any unlock instructions, so I cannot access my open tickets.",
        priority: "High",
        status: "Open"
    },
    {
        creatorEmail: "james@ticketdesk.example",
        title: "Mobile layout breaks on ticket table",
        description:
            "On my phone, the ticket table overflows the screen and the action buttons are cut off, so I cannot open or edit tickets. The desktop layout looks fine.",
        priority: "Low",
        status: "Open"
    },
    {
        creatorEmail: "james@ticketdesk.example",
        title: "Dashboard summary counts look incorrect",
        description:
            "The summary cards show more open tickets than the list below them. I have compared the counts manually and the totals do not match after my latest status changes.",
        priority: "Medium",
        status: "In Progress"
    },
    {
        creatorEmail: "james@ticketdesk.example",
        title: "Duplicate email notifications for one ticket",
        description:
            "I receive the same update email twice whenever a ticket changes status. This started after I updated my notification preferences and affects every ticket I follow.",
        priority: "Medium",
        status: "In Progress"
    },
    {
        creatorEmail: "james@ticketdesk.example",
        title: "Cannot update phone number in profile",
        description:
            "Saving a new phone number in the profile form shows a success message but the old number remains after refreshing. The same happens with the secondary contact field.",
        priority: "Low",
        status: "Resolved"
    }
];

const seedDemo = async () => {
    await connectDB();

    const existingUsers = await User.find({
        email: { $in: DEMO_USERS.map((user) => user.email) }
    });

    const conflictingUser = existingUsers.find((user) => user.role !== "user");

    if (conflictingUser) {
        throw new Error(
            `${conflictingUser.email} already belongs to an administrator account. No changes were made.`
        );
    }

    const usersByEmail = new Map(existingUsers.map((user) => [user.email, user]));
    let usersCreated = 0;
    let usersSkipped = 0;

    for (const demoUser of DEMO_USERS) {
        if (usersByEmail.has(demoUser.email)) {
            usersSkipped += 1;
            console.log(`Demo user ${demoUser.email} already exists. Skipping creation.`);
            continue;
        }

        const hashedPassword = await bcrypt.hash(DEMO_PASSWORD, 10);

        const user = await User.create({
            name: demoUser.name,
            email: demoUser.email,
            password: hashedPassword,
            role: "user"
        });

        usersByEmail.set(user.email, user);
        usersCreated += 1;
        console.log(`Demo user ${demoUser.email} created.`);
    }

    let ticketsCreated = 0;
    let ticketsSkipped = 0;

    for (const demoTicket of DEMO_TICKETS) {
        const creator = usersByEmail.get(demoTicket.creatorEmail);

        const existingTicket = await Ticket.findOne({
            creator: creator._id,
            title: demoTicket.title
        });

        if (existingTicket) {
            ticketsSkipped += 1;
            continue;
        }

        await Ticket.create({
            title: demoTicket.title,
            description: demoTicket.description,
            priority: demoTicket.priority,
            status: demoTicket.status,
            creator: creator._id
        });

        ticketsCreated += 1;
    }

    console.log(
        `Demo users created: ${usersCreated}, skipped: ${usersSkipped}. ` +
        `Sample tickets created: ${ticketsCreated}, skipped: ${ticketsSkipped}.`
    );
    console.log("Demo data seeding complete. The demo password is documented in the README.");
};

try {
    await seedDemo();
} catch (error) {
    console.error(`Demo seeding failed: ${error.message}`);
    process.exitCode = 1;
} finally {
    if (mongoose.connection.readyState !== 0) {
        await mongoose.connection.close();
    }
}
