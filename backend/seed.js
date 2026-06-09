require("dotenv").config();
const mongoose = require("mongoose");
const { Doctor } = require("./models/doctors");
const { Author } = require("./models/authors");

const SAMPLE_DOCTORS = [
  { name: "د. أنور محمد", spec: "dermatology", price: 500, img: "AnwrMohamed.jpg", rank: "Professor" },
  { name: "د. أحمد محمد", spec: "dentistry", price: 350, img: "AhmedMohamed.jpg", rank: "Consultant" },
  { name: "د. يوسف محمد", spec: "psychiatry", price: 300, img: "YoussefMohamed.jpg", rank: "Senior Specialist" },
  { name: "د. مجدي أحمد", spec: "pediatrics", price: 250, img: "MagdyAhmed.jpg", rank: "Consultant" },
  { name: "د. عمر طارق", spec: "neurology", price: 200, img: "OmarTariq.jpg", rank: "Specialist" },
  { name: "د. فاطمة الزهراء", spec: "vascular-surgery", price: 150, img: "FatimaZahra.jpg", rank: "Resident" },
  { name: "د. سارة كمال", spec: "general-surgery", price: 400, img: "SarahKamal.jpg", rank: "Senior Consultant" },
  { name: "د. نورهان عبد الرحمن", spec: "gynecology", price: 100, img: "NourhanAbdelrahman.jpg", rank: "Specialist" },
  { name: "د. أسماء محمد", spec: "internal-medicine", price: 50, img: "AsmaaMohamed.jpg", rank: "Intern" },
];

async function seedData() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("🟢 Connected to Database...");

    await Doctor.deleteMany({});
    await Author.deleteMany({});
    console.log("🧹 Cleared old data...");

    const doctorsToInsert = [];

    for (const doc of SAMPLE_DOCTORS) {
      const doctorAuthor = await Author.create({
        name: doc.name,
        bio: `${doc.rank} in ${doc.spec}. Dedicated to providing high-quality care.`,
        email: `${doc.name.replace(/\s+/g, '').toLowerCase()}@medibook.com`
      });

      doctorsToInsert.push({
        title: doc.name,
        rank: doc.rank,
        description: `أنا ${doc.rank} متخصص في قسم ${doc.spec}. هدفي تقديم أفضل رعاية طبية دقيقة ومتابعة مستمرة لضمان صحة المرضى.`,
        price: doc.price,
        category: doc.spec,
        discount: 0,
        doctorCover: doc.img, 
        author: doctorAuthor._id,
        tags: [doc.spec, doc.rank, "طبيب"],
        isPublished: true
      });
    }

    await Doctor.insertMany(doctorsToInsert);
    console.log(`✅ Successfully injected ${doctorsToInsert.length} Doctors!`);
    process.exit(0);

  } catch (error) {
    console.error("❌ Error: ", error);
    process.exit(1);
  }
}

seedData();