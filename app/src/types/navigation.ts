export type BookshelfScreenParams = undefined;
export type ReaderScreenParams = { id: string };
export type MangaListScreenParams = undefined;

export interface StackParamList {
  bookshelf: BookshelfScreenParams;
  reader: ReaderScreenParams;
  mangaList: MangaListScreenParams;
}