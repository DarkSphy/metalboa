import fs from 'fs';
import path from 'path';
import glob from 'glob';
import sharp from 'sharp';

async function processLogo(inputPath, outputPath, removeBorder = false) {
  let img = sharp(inputPath);
  
  if (removeBorder) {
    const metadata = await img.metadata();
    const w = metadata.width;
    const h = metadata.height;
    const cropX = Math.floor(w * 0.04);
    const cropY = Math.floor(h * 0.04);
    img = img.extract({ left: cropX, top: cropY, width: w - cropX * 2, height: h - cropY * 2 });
  }

  // Convert to grayscale, then negate to make black background and white logo
  // Then we will extract the brightness channel as the alpha channel over a solid white image.
  // Wait, sharp can do: grayscale, negate, then toColorspace('b-w') and use as alpha channel!
  
  const buffer = await img.grayscale().negate().toBuffer();
  
  // We want a solid white image, and use `buffer` as its alpha.
  const metadata = await sharp(buffer).metadata();
  
  await sharp({
    create: {
      width: metadata.width,
      height: metadata.height,
      channels: 4,
      background: { r: 255, g: 255, b: 255, alpha: 1 }
    }
  })
  .joinChannel(buffer) // Use the negated grayscale as alpha channel
  .trim() // Auto crop transparent edges
  .png()
  .toFile(outputPath);
}

async function main() {
  const dir = "src/assets/clients";
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  // find images in the temp folder
  const tempDir = "C:/Users/User/.gemini/antigravity/brain/tempmediaStorage";
  const files = fs.readdirSync(tempDir)
    .filter(f => f.endsWith('.jpg') || f.endsWith('.png'))
    .map(f => path.join(tempDir, f));

  console.log("Found files:", files);

  for (const f of files) {
    const metadata = await sharp(f).metadata();
    const w = metadata.width;
    const h = metadata.height;
    console.log(`File ${f}: ${w}x${h}`);

    if (w > h * 2 && w > 1000) {
      console.log("-> Detected as grid!");
      const cw = Math.floor(w / 5);
      const ch = Math.floor(h / 3);
      let count = 1;

      for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 5; col++) {
          const left = col * cw;
          const top = row * ch;
          const pieceBuffer = await sharp(f)
            .extract({ left, top, width: cw, height: ch })
            .toBuffer();
            
          // Save piece to temp file to process
          const tmpPiece = `temp_piece_${count}.png`;
          fs.writeFileSync(tmpPiece, pieceBuffer);
          
          await processLogo(tmpPiece, path.join(dir, `client_${count}.png`), true);
          fs.unlinkSync(tmpPiece);
          count++;
        }
      }
    } else {
      console.log("-> Detected as single logo!");
      const name = path.basename(f, path.extname(f));
      await processLogo(f, path.join(dir, `logo_${name}.png`), false);
    }
  }
  console.log("Processing complete.");
}

main().catch(console.error);
