const email = "blyver@accuratedesigns.ca";
const phone = "416-768-1290";
const office = "1215 Queensway E, Unit 56\nMississauga, ON L4Y 0G4";

export const contacts = {
  Email: { label: email, href: "mailto:" + email },
  Phone: { label: phone, href: "tel:+1" + phone.replace(/-/g, "") },
  Office: {
    label: office,
    href: "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent(office.replace("\n", ", ") + ", Canada"),
  },
};
