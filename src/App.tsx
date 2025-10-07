import { use, useEffect, useState } from "react";
import type { FlagProps } from "./Components/Flag";
import Flag from "./Components/Flag";

type AppProps = {
  name: string;
  region: string;
  capital: string;
  subregion: string;
  flag: string;
};

function App() {
  const [datas, setData] = useState<FlagProps[]>([]);
  const [random, setRandom] = useState(0);
  const [streak, setStreak] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);

  useEffect(() => {
    fetch("/data.json")
      .then((response) => response.json())
      .then((data) => {
        setData(data);
        setRandom(Math.floor(Math.random() * data.length));
      });
  }, []);

  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-4">
      {datas.length > 0 && (
        <Flag
          name={datas[random].name}
          region={datas[random].region}
          capital={datas[random].capital}
          subregion={datas[random].subregion}
          flag={datas[random].flag}
        />
      )}

      <div className="flex flex-row gap-4 mt-8">
        <input
          id="guess"
          type="text"
          className="w-[200px] h-[50px] border-gray-600 border-[2px] rounded-sm p-2"
        />
        <button
          className="w-[50px] h-[50px] border-gray-600 border-[2px] rounded-sm p-2 hover:bg-gray-300"
          onClick={() => {
            const input = document.getElementById("guess") as HTMLInputElement;
            if (
              input.value.toLowerCase() === datas[random].name.toLowerCase()
            ) {
              setStreak(streak + 1);
              setCorrect(correct + 1);
            } else {
              setStreak(0);
              setWrong(wrong + 1);
            }
            input.value = "";
            setRandom(Math.floor(Math.random() * datas.length));
          }}
        ></button>
      </div>
      <p>Current streak: {streak}</p>
      <p>Correct answers: {correct}</p>
      <p>Wrong answers: {wrong}</p>
    </main>
  );
}

export default App;
