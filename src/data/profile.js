import { advisorProfile } from "./insuranceData";

export const profile = {
  name: advisorProfile.name,
  title: advisorProfile.title,
  initials: advisorProfile.initials,
  email: advisorProfile.email,
  phone: advisorProfile.phone,
  phoneHref: advisorProfile.phoneHref,
  whatsappHref: advisorProfile.whatsappHref,
  location: advisorProfile.location,
  locationHref: advisorProfile.locationHref,
  googleMapsUrl: advisorProfile.googleMapsUrl,
  officeAddress: advisorProfile.officeAddress,
  branch: advisorProfile.branch,
  agencyCode: advisorProfile.agencyCode,
  brochure: "/lic-solutions-guide.pdf",
};

export const projectLinks = {
  protection: {
    live: "#contact",
    details: "#plans",
  },
  child: {
    live: "#contact",
    details: "#plans",
  },
  retirement: {
    live: "#contact",
    details: "#plans",
  },
  savings: {
    live: "#contact",
    details: "#plans",
  },
};
