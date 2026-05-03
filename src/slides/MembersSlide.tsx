import { SlideShell } from "./SlideShell";
import alaeddineKamoun from "../assets/members/Alaeddine Kamoun.jpg";
import douaBoudokhan from "../assets/members/Doua Boudokhan.jpg";
import hazemMbarek from "../assets/members/Hazem Mbarek.jpg";
import mohamedAzizMasmoudi from "../assets/members/Mohamed Aziz Masmoudi.jpg";
import nourChokri from "../assets/members/Nour Chokri.jpg";
import ranimAmmar from "../assets/members/Ranim Ammar.jpg";
import yesmineBenAlaya from "../assets/members/Yesmine Ben Alaya.jpg";

const MEMBERS = [
  { name: "Alaeddine Kamoun", image: alaeddineKamoun },
  { name: "Doua Boudokhan", image: douaBoudokhan },
  { name: "Hazem Mbarek", image: hazemMbarek },
  { name: "Mohamed Aziz Masmoudi", image: mohamedAzizMasmoudi },
  { name: "Nour Chokri", image: nourChokri },
  { name: "Ranim Ammar", image: ranimAmmar },
  { name: "Yesmine Ben Alaya", image: yesmineBenAlaya },
];

export function MembersSlide() {
  return (
    <SlideShell
      eyebrow="Members"
      title={
        <>
          The people behind the <span className="text-teal-500">work</span>
        </>
      }
      fullWidth
    >
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-12">
        {MEMBERS.map((member, index) => {
          const lastRowStart = MEMBERS.length - 3;
          const isLastRow = index >= lastRowStart;
          const lastRowPosition = index - lastRowStart;
          const lastRowStarts = ["lg:col-start-2", "lg:col-start-5", "lg:col-start-8"];
          return (
            <div
              key={member.name}
              className={`card flex flex-col items-center gap-4 p-6 text-center lg:col-span-3 ${
                isLastRow ? lastRowStarts[lastRowPosition] : ""
              }`}
            >
              <img
                src={member.image}
                alt={member.name}
                className="h-28 w-28 rounded-full object-cover ring-4 ring-white shadow-sm"
              />
              <div>
                <p className="text-lg font-semibold text-navy-700">{member.name}</p>
              </div>
            </div>
          );
        })}
      </div>
    </SlideShell>
  );
}
