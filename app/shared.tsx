// Links and the arrow glyph shared by the page and its footer.

export const EMAIL = "mailto:dadinurardhi@gmail.com?subject=Full-time%20remote%20frontend%20role";
export const GITHUB = "https://github.com/dna-ardhi";
export const LINKEDIN = "https://www.linkedin.com/in/dadinurardhi/";
export const CV = "https://drive.google.com/file/d/1aM3d-xxOIBiAO0fos0Nffk12jlz-cyal/view?usp=drive_link";
export const KBI = "https://dna-ardhi.github.io/kode-bank-indonesia/";
export const KBI_SOURCE = "https://github.com/dna-ardhi/kode-bank-indonesia";

export function Arrow() {
  return (
    <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
      <path className="m-arrow__stem" d="M1 6h8" />
      <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
    </svg>
  );
}
