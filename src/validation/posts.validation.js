export default function validatePost(caption, images, comments) {
  const errors = [];
  if (caption !== undefined) {
    if (typeof caption !== "string") {
      errors.push({ message: "invalid caption type" });
    } else if (caption.length > 2000) {
      errors.push({ message: "the max length for the caption is 2000" });
    }
  }

  if (images !== undefined) {
    if (!Array.isArray(images)) {
      errors.push({ message: "invalid image type, must be an array" });
    } else {
      if (images.length > 20) {
        errors.push({ message: "the max number of images is 20" });
      }

      if (images.some((img) => typeof img !== "string")) {
        errors.push({ message: "invalid image type" });
      }
    }
  }

  if (comments !== undefined) {
    if (!Array.isArray(comments)) {
      errors.push({ message: "invalid comments type, must be an array" });
    } else if (comments.some((cmnt) => typeof cmnt !== "string")) {
      errors.push({ message: "invalid comment type" });
    }
  }
  return errors;
}
