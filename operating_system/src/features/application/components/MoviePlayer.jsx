import { use, useRef, useState } from "react";
import Draggable from "react-draggable";
import Modal from "react-modal";
import ApplicationsHeader from "../../shared/components/ApplicationsHeader";
import { FaAnglesLeft, FaAnglesRight, FaP } from "react-icons/fa6";
import { FaPlay, FaPause, FaVideo } from "react-icons/fa";
import ReactPlayer from "react-player";
import useMovieModal from "../../store/useMovieModal";
import useNowMovie from "../../store/useNowMovie";

function MoviePlayer() {
  const trailers = [
    {
      id: 1,
      title: "Attack on Titans",
      src: "assets/trailers/attack.mp4",
      cover: "",
    },
    {
      id: 2,
      title: "solo Leveling",
      src: "assets/trailers/solo.mp4",
      cover: "",
    },
    {
      id: 3,
      title: "The Shawshank Redemption",
      src: "assets/trailers/redem.mp4",
      cover: "",
    },
  ];
  const [movies, setMovies] = useState(trailers);
  const { nowMovie, setNowMovie } = useNowMovie();
  const [playing, setPlaying] = useState(true);

  const { isOpen, setIsOpen } = useMovieModal();
  const elementRef = useRef(null);

  return (
    <>
      <Modal
        isOpen={isOpen}
        onRequestClose={() => setIsOpen(false)}
        style={{
          content: {
            backgroundColor: "rgba(0,0,0,0)",
            border: "none",
            overflow: "hidden",
            width: "100vw",
            height: "100vh",
            left: 0,
            top: 0,
          },
          overlay: {
            backgroundColor: "rgba(0,0,0,0)",
          },
        }}
      >
        <Draggable nodeRef={elementRef}>
          <main className="h-11/12 w-11/12 rounded-xl" ref={elementRef}>
            <ApplicationsHeader
              onClose={() => {
                setIsOpen(false);
              }}
            />
            <section className="w-full h-full rounded-xl flex shadow-xl shadow-stone-950">
              <div className="w-10/12 backdrop-blur-2xl">
                <div className=" h-18/20 flex justify-center items-center">
                  {nowMovie.src ? (
                    <ReactPlayer
                      src={nowMovie.src}
                      playing={playing}
                      style={{
                        objectFit: "fill",
                        width: "100%",
                        height: "100%",
                      }}
                    />
                  ) : (
                    <FaVideo color="white" size={64} />
                  )}
                </div>
                <div className="h-2/20 flex justify-center items-center">
                  <section className=" w-2/12 h-3/4 flex justify-between items-center">
                    <div className="text-2xl bg-[#ffffff4d] hover:bg-[#ffffff80] cursor-pointer rounded-full p-2">
                      <FaAnglesLeft onClick={() => {}} color="white" />
                    </div>
                    <div
                      onClick={() => {
                        setPlaying(!playing);
                      }}
                      className="text-2xl bg-[#ffffff4d] hover:bg-[#ffffff80] cursor-pointer rounded-full p-2"
                    >
                      {playing ? (
                        <FaPause color="white" />
                      ) : (
                        <FaPlay color="white" />
                      )}
                    </div>
                    <div className="text-2xl bg-[#ffffff4d] hover:bg-[#ffffff80] cursor-pointer rounded-full p-2">
                      <FaAnglesRight
                        color="white"
                        onClick={() =>
                          playerRef.current.seekTo(
                            playerRef.current.getCurrentTime() + 5
                          )
                        }
                      />
                    </div>
                  </section>
                </div>
              </div>
              <div className="w-2/12 backdrop-blur-2xl bg-[#00000036] overflow-auto gap-2 p-2">
                {movies.map((movies) => (
                  <div
                    onClick={() => {
                      setNowMovie(movies);
                    }}
                    className={` p-1 flex flex-col justify-center items-center cursor-pointer rounded-xl overflow-hidden mt-2 ${
                      nowMovie?.id == movies.id
                        ? "outline-purple-600 outline-6 transition duration-150"
                        : ""
                    }`}
                  >
                    <ReactPlayer
                      src={movies.src}
                      style={{
                        width: "100%",
                        height: "100%",
                      }}
                    />
                    <h1 className="text-sm text-white">{movies.title}</h1>
                  </div>
                ))}
              </div>
            </section>
          </main>
        </Draggable>
      </Modal>
    </>
  );
}

export default MoviePlayer;
