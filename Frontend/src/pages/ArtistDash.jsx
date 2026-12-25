
import { useEffect, useState } from "react";
import { getMusic, uploadMusic } from "../services/music.api";

const ArtistDash = () => {
  const [title, setTitle] = useState("");
  const [file, setFile] = useState(null);
  const [musics, setMusics] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [inputError, setInputError] = useState(false);

  async function submitHandler(e) {
    e.preventDefault();

    if (!title.trim() || !file) {
      setInputError(true);
      setTimeout(() => setInputError(false), 3000);
      return;
    }

    setInputError(false);

    try {
      setLoading(true);
      setError("");

      const formData = new FormData();
      formData.append("title", title);
      formData.append("music", file);

      await uploadMusic(formData);

      setTitle("");
      setFile(null);
      e.target.reset();

      await fetchMusic();

    } catch (error) {
      setError(error.response?.data?.msg || "Failed to upload music");
      setTimeout(() => setError(""), 3000);
    } finally {
      setLoading(false);
    }
  }

  async function fetchMusic() {
    try {
      setError("");
      const data = await getMusic();
      setMusics(data.dbMusic);
    } catch (error) {
      setError(error.response?.data?.msg || "Failed to load music");
    }
  }

  useEffect(() => {
    fetchMusic();
  }, []);

  return (
    <div className="min-h-screen bg-[#121212] text-white">
      {/* Upload Section */}
      <div className="bg-[#181818] border-b border-white/10 px-6 py-8 md:px-12">
        <div className="max-w-6xl mx-auto">
          <p className="text-green-400 text-xs font-bold uppercase tracking-[3px] mb-2">
            Artist Studio
          </p>

          <h1 className="text-3xl md:text-4xl font-bold mb-6">
            Upload your music<span className="text-green-500">.</span>
          </h1>

          <form
            onSubmit={submitHandler}
            className="flex flex-col md:flex-row gap-4 items-stretch md:items-end"
          >
            <div className="flex-1">
              <label className="block text-sm text-gray-400 mb-2">
                Song Title
              </label>
              <input
                onChange={(e) => setTitle(e.target.value)}
                value={title}
                type="text"
                placeholder="Enter song title"
                className="w-full bg-[#282828] border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-green-500"
              />
            </div>

            <div className="flex-1">
              <label className="block text-sm text-gray-400 mb-2">
                Audio File
              </label>
              <input
                onChange={(e) => setFile(e.target.files[0])}
                type="file"
                accept="audio/*"
                className="w-full bg-[#282828] border border-white/10 rounded-lg px-3 py-2.5 text-sm text-gray-300 file:bg-green-500 file:text-black file:font-semibold file:border-0 file:rounded-md file:px-3 file:py-2 file:mr-3 file:cursor-pointer"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="bg-green-500 disabled:hover:bg-green-500 disabled:cursor-not-allowed disabled:opacity-50 hover:bg-green-400 text-black font-bold px-8 py-3 rounded-full transition"
            >
              {loading ? "Loading ..." : "Upload Music"}
            </button>
          </form>

          {inputError && (
            <p className="mt-3 text-sm text-red-400">
              Please enter a title and select an audio file.
            </p>
          )}

          {error && (
            <p className="mt-3 text-sm text-red-400">
              {error}
            </p>
          )}
        </div>
      </div>

      {/* Music Library */}
      <div className="max-w-6xl mx-auto px-6 py-10 md:px-12">
        <div className="mb-8">
          <p className="text-green-400 text-xs font-bold uppercase tracking-[3px] mb-2">
            Your Collection
          </p>
          <h2 className="text-2xl md:text-3xl font-bold">
            Your Uploaded Music
          </h2>
          <p className="text-gray-400 text-sm mt-2">
            Listen to your tracks and explore your music library.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {musics.map((music) => (
            <div
              key={music._id}
              className="bg-[#202020] hover:bg-[#292929] rounded-xl p-5 border border-white/5 transition duration-200"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 shrink-0 rounded-lg bg-green-500/15 flex items-center justify-center text-green-400 text-2xl">
                  ♪
                </div>

                <div className="min-w-0">
                  <h3 className="font-semibold text-lg truncate">
                    {music.title}
                  </h3>
                  <p className="text-gray-400 text-sm truncate">
                    {music.by?.username || "Unknown Artist"}
                  </p>
                </div>
              </div>

              <audio src={music.musicUrl} controls className="w-full" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ArtistDash;
