import { Injectable, Inject } from '@nestjs/common';
// import puppeteer from 'puppeteer';
import puppeteer from 'puppeteer-core';

// import {executablePath} from 'puppeteer';
import { ConfigService } from '@nestjs/config';
import fs from 'fs';
import path from 'path';
import iconv from 'iconv-lite';
@Injectable()
export class PdfService {
  constructor(
    @Inject(ConfigService)
    private config: ConfigService,
  ) {}
  async convertToPdf(url: string, res: any) {
    const browser = await puppeteer.launch({
      headless: true,
      // executablePath: '/home/www/.cache/puppeteer/chrome/linux-128.0.6613.119/chrome-linux64/chrome',
      executablePath: `C:\\Users\\Y780S_SIT_I_N\\AppData\\Local\\Google\\Chrome\\Application\\chrome.exe`,
    });
    const page = await browser.newPage();
    await page.goto(url, { waitUntil: 'networkidle0' });
    const pdfBuffer: any = await page.pdf({ format: 'A4', printBackground: true });
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment;filename="export.pdf"');
    res.setHeader('Access-Control-Expose-Headers', 'Content-Disposition');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    // await page.setContent(`${url}`, {
    //   waitUntil: 'networkidle0',
    // });
    // const pdf: any = await page.pdf({ format: 'A4', printBackground: true });
    await browser.close();
    res.end(pdfBuffer, 'binary');
    // return pdf;
  }

  /**
   * 保存文件到本地
   * @param file
   */
  async saveFileLocal(file: Express.Multer.File) {
    const rootPath = process.cwd();
    //文件根目录
    const baseDirPath = path.join(rootPath, this.config.get('app.file.location'));
    console.log(baseDirPath, 'baseDirPath');
    //对文件名转码
    const originalname = iconv.decode(Buffer.from(file.originalname, 'binary'), 'utf8');
    console.log(originalname, 'originalname');
    //重新生成文件名加上时间戳
    const newFileName = this.getNewFileName(originalname);
    console.log(newFileName, 'newFileName');
    //文件路径
    const targetFile = path.join(baseDirPath, newFileName);
    //文件目录
    const sourceFilesDir = path.dirname(targetFile);
    //文件相对地址
    const relativeFilePath = targetFile.replace(baseDirPath, '');

    if (!fs.existsSync(sourceFilesDir)) {
      this.mkdirsSync(sourceFilesDir);
    }
    fs.writeFileSync(targetFile, file.buffer);

    //文件服务完整路径
    const fileName = path.join(this.config.get('app.file.serveRoot'), relativeFilePath);
    const _fileName = fileName.replaceAll('\\', '/');
    const url = this.config.get('app.file.domain') + _fileName;
    // path.join(, _fileName);

    return {
      fileName: _fileName,
      newFileName: newFileName,
      url: url,
    };
  }
  /**
   * 递归创建目录 同步方法
   * @param dirname
   * @returns
   */
  mkdirsSync(dirname) {
    if (fs.existsSync(dirname)) {
      return true;
    } else {
      if (this.mkdirsSync(path.dirname(dirname))) {
        fs.mkdirSync(dirname);
        return true;
      }
    }
  }
  /**
   * 生成新的文件名
   * @param originalname
   * @returns
   */
  getNewFileName(originalname: string): string {
    if (!originalname) {
      return originalname;
    }
    const newFileNameArr = originalname.split('.');
    newFileNameArr[newFileNameArr.length - 2] = `${newFileNameArr[newFileNameArr.length - 2]}_${new Date().getTime()}`;
    return newFileNameArr.join('.');
  }
}
