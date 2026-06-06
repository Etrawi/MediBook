require("dotenv").config();
const mongoose = require("mongoose");
const { Doctor } = require("./models/doctors");
const { Author } = require("./models/authors");

const SAMPLE_DOCTORS = [
  { name: "Dr. Anwr Mohamed", spec: "emergency", price: 1000, img: "settings/AnwrMohamed.jpg", isMale: true },
  { name: "Dr. Ahmed Mohamed", spec: "dentistry", price: 850, img: "settings/AhmedMohamed.jpg", isMale: true },
  { name: "Dr. Youssef Mohamed", spec: "orthopedics", price: 800, img: "settings/YoussefMohamed.jpg", isMale: true },
  { name: "Dr. Magdy Ahmed", spec: "cardiology", price: 1200, img: "settings/MagdyAhmed.jpg", isMale: true },
  { name: "Dr. Omar Tariq", spec: "neurology", price: 880, img: "settings/OmarTariq.jpg", isMale: true },
  { name: "Dr. Fatima Zahra", spec: "nutrition", price: 930, img: "settings/FatimaZahra.jpg", isMale: false },
  { name: "Dr. Sarah Kamal", spec: "dermatology", price: 1000, img: "settings/SarahKamal.jpg", isMale: false },
  { name: "Dr. Nourhan Abdelrahman", spec: "pediatrics", price: 1200, img: "settings/NourhanAbdelrahman.jpg", isMale: false },
  { name: "Dr. Asmaa Mohamed", spec: "ophthalmology", price: 897, img: "settings/AsmaaMohamed.jpg", isMale: false },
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
        bio: `استشاري متخصص في ${doc.spec} بخبرة تتجاوز 10 سنوات.`,
        email: `${doc.name.replace(/\s+/g, '').toLowerCase()}@medibook.com`
      });

      doctorsToInsert.push({
        title: doc.name,
        description: `أنا استشاري متخصص في قسم ${doc.spec}. هدفي تقديم أفضل رعاية طبية دقيقة ومتابعة مستمرة لضمان صحة المرضى. سعر الكشف ${doc.price} ج.م.`,
        price: doc.price,
        category: doc.spec,
        discount: 0,
        doctorCover: doc.img, 
        author: doctorAuthor._id,
        tags: [doc.spec, "استشارة", "طبيب"],
        isPublished: true
      });
    }

    await Doctor.insertMany(doctorsToInsert);
    console.log(`✅ Successfully injected ${doctorsToInsert.length} Sample Doctors!`);
    process.exit(0);

  } catch (error) {
    console.error("❌ Error: ", error);
    process.exit(1);
  }
}

seedData();