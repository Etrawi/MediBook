function uploadsPath(filename) {
  return `/uploads/${filename}`;
}

function sliderPathsFromFiles(files) {
  return (files || []).map((f) => uploadsPath(f.filename));
}

function parseTags(body) {
  if (Array.isArray(body.tags)) return body.tags;
  if (typeof body.tags === "string") {
    try {
      const parsed = JSON.parse(body.tags);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return body.tags.split(",").map((t) => t.trim()).filter(Boolean);
    }
  }
  return body.tags;
}

function parseSliderImages(body) {
  if (Array.isArray(body.doctorSliderImages)) return body.doctorSliderImages;
  if (typeof body.doctorSliderImages === "string") {
    try {
      const parsed = JSON.parse(body.doctorSliderImages);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
  return body.doctorSliderImages || [];
}

function resolveDoctorImages(req, existing) {
  const files = req.files || {};
  const coverFile = files.doctorCover && files.doctorCover[0];
  const sliderFiles = files.doctorSliderImages || [];

  const doctorCover = coverFile
    ? uploadsPath(coverFile.filename)
    : req.body.doctorCover !== undefined
      ? req.body.doctorCover
      : existing?.doctorCover;

  let doctorSliderImages;
  if (sliderFiles.length > 0) {
    doctorSliderImages = sliderPathsFromFiles(sliderFiles);
  } else if (req.body.doctorSliderImages !== undefined) {
    doctorSliderImages = parseSliderImages(req.body);
  } else {
    doctorSliderImages = existing?.doctorSliderImages;
  }

  return { doctorCover, doctorSliderImages };
}

function buildDoctorPayload(req, existing) {
  const { doctorCover, doctorSliderImages } = resolveDoctorImages(req, existing);

  return {
    title: req.body.title,
    description: req.body.description,
    price: req.body.price,
    discount: req.body.discount,
    doctorCover,
    doctorSliderImages,
    author: req.body.author,
    category: req.body.category,
    tags: parseTags(req.body),
    isPublished: req.body.isPublished,
  };
}

module.exports = {
  uploadsPath,
  sliderPathsFromFiles,
  parseTags,
  parseSliderImages,
  resolveDoctorImages,
  buildDoctorPayload,
};
