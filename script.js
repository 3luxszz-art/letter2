const text = `
merry chirstmas maddie madison jackson hilton horton the 5th

You have been an amazing friend to me these past 2.5 years even though
 we have gaps in our friendship because of you ghosting me twice i still
 appreciate you for being there for me all the time through both my toxic
 relationships although you gave me amazing wonderful advice i never took
 it until it was too late i should listen to you more and thank you more for
 always being there for me youre one of the most best friends ive had in my life
 ever and although you ragebait me at times ill always enjoy every moment i get
 to spend with you all the laughable, angry,  sad and other moments we share are
 so important to me because after everything ur still there for me and put up with
 everything you make fun of me alot and i dont mind because i know at the end of
 the day your one of the few people in my life who still are here for me i think
 our opposite hobbies and things we like is what make us such good friends even
 though that sounds funny i believe its what made us close i am forever grateful
 to have you in my life and i want to wish you a merry christmas and hope today goes great for you
`;

let i = 0;
const speed = 35;

function type() {
  const el = document.getElementById("typed-text");
  if (!el) return; // safety
  if (i < text.length) {
    el.innerHTML += text.charAt(i);
    i++;
    setTimeout(type, speed);
  }
}

document.addEventListener("DOMContentLoaded", type);
