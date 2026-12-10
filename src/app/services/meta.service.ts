import { Injectable } from '@angular/core';
import { AngularFirestore, AngularFirestoreCollection } from '@angular/fire/compat/firestore';
import { Metas } from '../models/meta.model';

@Injectable({
  providedIn: 'root'
})
export class MetaService {

  accessMeta = 'Meta service running...';

  private dbPath = '/metas';
  metaRef: AngularFirestoreCollection<Metas>;

  constructor(private db: AngularFirestore) { 
    this.metaRef = db.collection(this.dbPath);
  }

  getMeta(): AngularFirestoreCollection<Metas> {
    return this.metaRef;
  }

  createMeta(miMeta: Metas): any {
    return this.metaRef.add({ ...miMeta });
  }

  deleteMeta(id?: string): Promise<void> {
    return this.metaRef.doc(id).delete();
  }
}
