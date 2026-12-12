import { Pipe, PipeTransform } from '@angular/core';

const ARABIC_DATE_FORMATTER = new Intl.DateTimeFormat('ar-EG', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

@Pipe({
  name: 'arabicDate',
  standalone: true,
})
export class ArabicDatePipe implements PipeTransform {
  transform(dateString: string | undefined): string {
    if (!dateString) return '';
    return ARABIC_DATE_FORMATTER.format(new Date(dateString));
  }
}
