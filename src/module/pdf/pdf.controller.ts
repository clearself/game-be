import { Controller, Post, Body, Res } from '@nestjs/common';
// import { Response } from 'express';
// import { PDFDocument } from 'pdfkit';
import { PdfService } from './pdf.service';

@Controller('markdown')
export class PdfController {
  constructor(private readonly markdownService: PdfService) {}

  @Post('pdf')
  async getPdf(@Body('content') content: string, @Res() res): Promise<any> {
    this.markdownService.convertToPdf(content, res);
    // res.end(pdfBuffer, 'binary');
  }
}
