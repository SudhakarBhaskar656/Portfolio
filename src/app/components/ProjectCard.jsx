import React from "react";
import Image from "next/image";
import { CodeBracketIcon, EyeIcon } from "@heroicons/react/24/outline";
import Link from "next/link";

const ProjectCard = ({ image, title, description, gitUrl, previewUrl }) => {
  return (
    <div>
      <div className="aspect-video rounded-t-xl relative group overflow-hidden bg-white">
        <Image src={image} alt={`${title} screenshot`} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-contain" />
        {(gitUrl || previewUrl) && <div className="overlay items-center justify-center absolute top-0 left-0 w-full h-full bg-[#181818] bg-opacity-0 hidden group-hover:flex group-hover:bg-opacity-80 transition-all duration-500 ">
          {gitUrl && <Link
            href={gitUrl}
            target="_blank"
            rel="noreferrer"
            className="h-14 w-14 mr-2 border-2 relative rounded-full border-[#ADB7BE] hover:border-white group/link"
          >
            <CodeBracketIcon className="h-10 w-10 text-[#ADB7BE] absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2  cursor-pointer group-hover/link:text-white" />
          </Link>}
          {previewUrl && <Link
            href={previewUrl}
            target="_blank"
            rel="noreferrer"
            className="h-14 w-14 border-2 relative rounded-full border-[#ADB7BE] hover:border-white group/link"
          >
            <EyeIcon className="h-10 w-10 text-[#ADB7BE] absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2  cursor-pointer group-hover/link:text-white" />
          </Link>}
        </div>}
      </div>
      <div className="text-white rounded-b-xl mt-3 bg-[#181818] py-6 px-4">
        <h5 className="text-xl font-semibold mb-2">{title}</h5>
        <p className="text-[#ADB7BE]">{description}</p>
        {previewUrl && (
          <Link href={previewUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 mt-5 text-emerald-400 hover:text-emerald-300 font-semibold">
            Visit live project <span aria-hidden="true">↗</span>
          </Link>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;
