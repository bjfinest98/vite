import React from 'react';

const UploadForm = () => {
  return (
    <main className="flex gap-8 p-8 bg-gray-100 min-h-screen font-sans">
      {/* Upload Section */}
      <section className="flex-1 bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold text-gray-800">Upload Files</h2>
        <div className="border-2 border-dashed border-slate-400 p-12 text-center text-[#041329] rounded-lg mt-4 cursor-pointer">
          <h4>
            Drop files to upload or <br />
            <span className="text-green-700 font-bold cursor-pointer">browse</span>
          </h4>
        </div>
      </section>

      {/* Description Panel */}
      <section className="flex-1 bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold text-gray-800">Description</h2>
        <form className="flex flex-col gap-4 mt-4">
          <label htmlFor="topic" className="text-green-700 text-lg">Topic</label>
          <input
            type="text"
            id="topic"
            name="topic"
            placeholder="Enter topic"
            className="p-3 border border-slate-300 rounded-md text-base"
          />

          <label htmlFor="category" className="text-green-700 text-lg">Category</label>
          <select
            id="category"
            name="category"
            className="p-3 border border-slate-300 rounded-md text-base"
          >
            <option value="none">None</option>
            <option value="ui/ux design">ui/ux design</option>
            <option value="web development">web development</option>
            <option value="cyber security">cyber security</option>
            <option value="data analysis">data analysis</option>
          </select>

          <label htmlFor="subject" className="text-green-700 text-lg">Subject</label>
          <textarea
            id="subject"
            name="subject"
            placeholder="Write a short message"
            className="p-3 border border-slate-300 rounded-md text-base resize-y min-h-[80px]"
          ></textarea>

          <div className="flex gap-4 mt-4">
            <button
              type="submit"
              className="bg-green-900 text-white px-6 py-3 rounded-md cursor-pointer"
            >
              Upload files
            </button>
            <button
              type="reset"
              className="bg-white text-slate-500 border border-slate-300 px-6 py-3 rounded-md cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </form>
      </section>
    </main>
  );
};

export default UploadForm;
