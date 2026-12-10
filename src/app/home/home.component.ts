import { Component } from '@angular/core';
import { Metas } from '../models/meta.model';
import { MetaService } from '../services/meta.service';
import { map } from 'rxjs';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  itemCount: number = 0;
  btntxt: string = "Agregar";
  goalText: string = "";
  meta: Metas[] = [];
  miMeta: Metas = new Metas();

  constructor(public metaService: MetaService){
    console.log(this.metaService);
    this.metaService.getMeta().snapshotChanges().pipe(
      map(changes => 
        changes.map(c =>
        ({ id: c.payload.doc.id, ...c.payload.doc.data() })
        )
      )
    ).subscribe(data => {
      this.meta = data;
      console.log(this.meta);
    });
  }

  AddMeta(){
    console.log(this.miMeta);
    this.metaService.createMeta(this.miMeta).then(() => {
      console.log('Created new item successfully!');
    });
  }

  DeleteMeta(id?: string){
    this.metaService.deleteMeta(id).then(() => {
      console.log('Deleted item successfully!');
    });
    console.log(id);
  }
}
