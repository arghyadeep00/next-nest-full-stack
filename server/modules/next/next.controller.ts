import { All, Controller, Req, Res } from "@nestjs/common";
import { Request, Response } from "express";
import { NextService } from "./next.service";

@Controller()
export class NextController {
  constructor(private readonly nextService: NextService) {}

  @All("*")
  renderNext(@Req() req: Request, @Res() res: Response) {
    return this.nextService.handle(req, res);
  }
}
