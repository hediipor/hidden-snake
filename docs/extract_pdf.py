from pypdf import PdfReader

try:
    reader = PdfReader("subject.pdf")
    with open("subject.txt", "w", encoding="utf-8") as f:
        for i, page in enumerate(reader.pages):
            text = page.extract_text()
            f.write(f"--- Page {i+1} ---\n")
            f.write(text)
            f.write("\n")
    print("Text extraction successful.")
except Exception as e:
    print(f"Error: {e}")
