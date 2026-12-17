import { All, Controller, Req, Res } from "@nestjs/common";
import { Request, Response } from "express";
import { NextService } from "./next.service";

@Controller()
export class NextController {
  constructor(private readonly nextService: NextService) {}

  @All("*")
  renderNext(@Req() req: Request, @Res() res: Response) {
    console.log("came to next controller😊");
    return this.nextService.handle(req, res);
  }
}
