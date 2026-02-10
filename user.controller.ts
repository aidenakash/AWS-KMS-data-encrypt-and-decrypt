 @Get("encrypt-data")
  async encryptData(@Query('data') data: string): Promise<any>{
    return await this.helperService.encryptData(data)
  }

  @Post("decrypt-data")
  async decryptData(@Body() original: any): Promise<any>{
    return await this.helperService.decryptData(original.original)
  }
  
  @Get("test-encrypt-decrypt")
  async testKms(@Query('original') original: string): Promise<any>{
    return await this.helperService.testKms(original)
  }
