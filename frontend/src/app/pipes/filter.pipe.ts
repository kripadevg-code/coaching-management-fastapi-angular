
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filter',
  standalone: true
})
export class FilterPipe implements PipeTransform {
  transform(items: any[], filter: any): any[] {
    if (!items || !filter) {
      return items;
    }

    if (typeof filter === 'object') {
      return items.filter(item => {
        return Object.keys(filter).every(key => {
          return item[key] === filter[key];
        });
      });
    }

    return items.filter(item => 
      JSON.stringify(item).toLowerCase().includes(filter.toLowerCase())
    );
  }
}
