import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'pMayusculas'
})
export class PMayusculasPipe implements PipeTransform {
  transform(value: string): String {
    return value.toUpperCase();
  }
}
