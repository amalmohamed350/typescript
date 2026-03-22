function identityAny(arg: any): any {
  return arg;
}

function identityNum(arg: number): number {
  return arg;
}

function identityStr(arg: string): string {
  return arg;
}
console.log(identityStr("Hello"));
console.log(identityNum(42));
console.log(identityAny(true)); 