import React from "react";

export type FlagProps = {
  name: string;
  region: string;
  capital: string;
  subregion: string;
  flag: string;
};

const Flag = (props: FlagProps) => {
  return (
    <div className="w-full max-w-sm">
      <img className="w-fit h-auto" src={props.flag} alt="" />
    </div>
  );
};

export default Flag;
