// The quotation form ("printing form"), from public/media/images/printing form.png.

export const ALLOWED_EXTENSIONS = ["stl", "step", "stp", "3mf", "obj", "dxf", "jpg", "jpeg"];
export const ALLOWED_LABEL = "STL, STEP, 3MF, OBJ, DXF, JPEG";
export const MAX_FILE_MB = 25;

export const materialOptions = [
  { value: "", label: "No preference" },
  { value: "ppgf", label: "PPGF" },
  { value: "hdpe", label: "HDPE" },
  { value: "petg", label: "PETG" },
];

export const quoteCopy = {
  title: "Let's bring your RAW Idea to life",
  intro: "I just need a few more details, and then the production department will contact you.",
  thanksTitle: "Thank you. Your request is in.",
  thanksBody:
    "The production department will contact you. If you sent a developed CAD file, it takes the fast track: we check it and agree any changes by email.",
};
