import { useState } from "react";

export default function Multer() {
  const [imageUrl, setImageUrl] = useState("");

  const API = "http://localhost:5000/uploads";

  const handleUpload = async (e) => {
    e.preventDefault();

    // get file input element
    // myfile is the name field in the input field
    const fileInput = e.target.myfile;
    /* .files is a special object which has 
     FileList object and FileList has a File 
     object which is look like an array that 
     keep the uploaded file in a array-like 
     strucutre  */
    const file = fileInput.files[0];

    if (!file) {
      alert("Please select a file first!");
      return;
    }

    // prepare formData
    const formData = new FormData();
    // here, file is coming from the selection
    formData.append("myfile", file);

    try {
      const res = fetch(API, {
        method: "POST",
        body: formData,
      });

      const data = await (await res).json();
      console.log("Server response: ", data);

      // getting image
      if (data.fileUrl) {
        console.log(data.fileUrl);
        setImageUrl(data.fileUrl);
      }
    } catch (error) {
      console.error("Error: ", error.message);
    }
  };

  return (
    <div>
      <h1 className="bg-yellow-700 p-4 text-center font-light">
        File Upload with multer
      </h1>
      <form
        encType="multipart/form-data"
        method="POST"
        onSubmit={handleUpload}
        className="flex flex-col mt-4 gap-4"
      >
        <label>Upload the image: </label>
        <input type="file" name="myfile" className="border-1 p-2" />
        <button
          type="submit"
          className="p-2 cursor-pointer rounded-lg hover:bg-indigo-900 duration-300 border-2"
        >
          Upload
        </button>
      </form>
      <br />

      <div>
        <h2>Uploaded Image: </h2>
        {imageUrl && <img src={imageUrl} alt="Preview" />}
      </div>
    </div>
  );
}
