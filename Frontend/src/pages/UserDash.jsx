import { useEffect } from "react";
import { useState } from "react";
import { getMusic } from "../services/music.api";

const UserDash = () => {
  const [musics, setMusics] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  

  async function fetchMusic() {

    try {
      
      setLoading(true);
      setError('');

      const data = await getMusic();
      setMusics(data.dbMusic);

    } catch (error) {
      setError(error.response?.data?.msg || 'failed to load music')

    } finally {
      setLoading(false)
  }
    
  }

  useEffect(() => {
    
    fetchMusic();

  }, [])

  return (
   <div className="min-h-screen bg-[#121212] text-white p-6 md:p-10">

  <div className="max-w-6xl mx-auto">



    {/* Header */}
    <div className="mb-10">
      <p className="text-sm text-green-400 font-semibold tracking-widest uppercase mb-2">
    
        Your Music Space
      </p>
    {loading && <p>Loading ...</p>}
    {error && <p>{error}</p>}
      <h1 className="text-3xl md:text-5xl font-bold">
        Enjoy The Music<span className="text-green-500">.</span>
      </h1>
      <p className="text-gray-400 mt-3">
        Discover and listen to music from your favourite artists.
      </p>
    </div>

    {/* Music Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

      {musics.map((music) => (
        <div
          key={music._id}
          className="bg-[#202020] hover:bg-[#292929] transition-all duration-200 rounded-xl p-5 border border-white/5"
        >

          <div className="flex items-center gap-3 mb-5">
            <div className="w-12 h-12 rounded-lg bg-green-500/15 flex items-center justify-center text-green-400 text-xl">
              ♪
            </div>

            <div className="min-w-0">
              <h2 className="font-semibold text-lg truncate">
                {music.title}
              </h2>
              <p className="text-gray-400 text-sm">
                {music.by?.username || "Unknown Artist"}
              </p>
            </div>
          </div>

          <audio
            src={music.musicUrl}
            controls
            className="w-full"
          />

        </div>
      ))}

    </div>
    {!loading && !error && musics.length === 0 && (
  <div className="flex flex-col items-center justify-center py-24 text-center">
    <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#242424]">
      <span className="text-4xl">♫</span>
    </div>

    <h2 className="text-xl font-semibold text-white">
      No music yet
    </h2>

    <p className="mt-2 max-w-sm text-sm text-gray-400">
      There are no tracks available right now. Check back later for new music.
    </p>
  </div>
)}

  </div>
</div>
  );
};

export default UserDash;
