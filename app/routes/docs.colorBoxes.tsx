import type { MetaFunction } from "@remix-run/node";
import { toPng, toSvg, toCanvas, toJpeg } from 'html-to-image';
import { useEffect, useRef, useState } from "react";
import { Stage, Layer, Rect, Circle, Image as KonvaImage, Transformer } from 'react-konva';

export const meta: MetaFunction = () => {
  return [
    { title: "Color Box" },
  ];
};

export default function ColorBoxes() {

  const downloadImage = () => {
    const node = document.querySelector('.my-box');
  
    if (node) {
      toSvg(node as HTMLElement)
        .then((dataUrl) => {
          const link = document.createElement('a');
          const link2 = new Image().crossOrigin = 'anonymous';
          link.download = 'color-box.png';
          link.href = dataUrl;
          link.click();
          window.open("http://localhost:5173/docs/colorBoxes", '_blank', "width=600,height=400");
          
        })
        .catch((error) => {
          console.error('Error downloading image:', error);
        });
    }
  }

  const [image, setImage] = useState<HTMLImageElement | null>(null);

  useEffect(() => {
    const img = new Image();
    img.src = "/static/favicon.png";
    img.onload = () => {
      setImage(img);
    };
  }, []);

  const rectRef = useRef();
  const trRef = useRef();
  
  useEffect(() => {
    trRef.current = rectRef.current;
  }, []);


  return (
    <>
    <style>
        {`
          .my-box {
            background: linear-gradient(#F7EC7D 20%, #E38F66 20%, #E38F66 40%, #AA445F 40%, #AA445F 70%, #62306D 70%, #62306D 100%);
          }
          .my-box:hover {
            background-color: #2980b9; /* Darker Blue */
          }
        `}
    </style>
        <div className="w-full h-full flex items-center justify-center flex-col">
            <div className="flex flex-col items-center justify-center bg-gray-100">
                <h1 className="text-3xl font-bold mb-4">Color Box</h1>
                <div className="grid grid-cols-3 gap-4">
                <div className="w-24 h-24 bg-red-500" children={<div children></div>}></div>
                <div className="w-24 h-24 bg-green-500"></div>
                <div className="w-24 h-24 bg-blue-500"></div>
                <div className="w-24 h-24 bg-yellow-500"></div>
                <div className="w-24 h-24 bg-purple-500"></div>
                <div className="w-24 h-24 bg-purple-500"></div>
                </div>
            </div>

            <br />
            <hr className="bg-black" />
            <br />

            <div className="flex flex-col items-center justify-center bg-gray-100">
                <h1 className="text-3xl font-bold mb-4">Color</h1>
                <br />
                <div className="w-40 h-40 my-box">
                  <h2>,dwjhcgdehvf</h2>
                </div>
            </div>

            <button onClick={downloadImage}>Download as PNG</button>

            <Stage width={600} height={600} className="border border-gray-300 my-4"> 
              <Layer>
                <KonvaImage
                  image={image as HTMLImageElement}
                  width={100}
                  height={100}
                  onMouseEnter={(e) => {
                    document.body.style.cursor = 'pointer';
                  }}
                  onMouseLeave={(e) => {
                    document.body.style.cursor = 'default'; 
                  }}
                  draggable
                 onDragMove={(e) => {
                    const node = e.target;
                    let x = node.x();
                    let y = node.y();
                    const minX = 0;
                    const minY = 0;
                    const maxX = 600 - node.width();
                    const maxY = 600 - node.height();

                    if (x < minX) x = minX;
                    if (y < minY) y = minY;
                    if (x > maxX) x = maxX;
                    if (y > maxY) y = maxY;

                    node.position({ x, y });
                  }}
                  ref={rectRef as any}
                />
                <Transformer
                  ref={trRef as any}
                  borderStroke="#000"
                  borderStrokeWidth={3}
                  anchorFill="#fff"
                  anchorStroke="#000"
                  anchorStrokeWidth={2}
                  anchorSize={20}
                  anchorCornerRadius={50}
                />
              </Layer>
            </Stage>


        </div>
    </>
  );
}
