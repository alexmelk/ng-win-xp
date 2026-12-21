import { Component } from '@angular/core';
import Webamp, { Track } from 'webamp';

@Component({
  selector: 'app-winamp',
  templateUrl: './winamp.component.html',
  styleUrls: ['./winamp.component.less'],
})
export class WinampComponent {
  constructor() {}

  async start() {
    const el: HTMLElement =
      document.getElementById('app__winamp') || new HTMLElement();
    const webamp = new Webamp({
      initialTracks: [
        <Track>{
          blob: await fetch(
            new URL(
              'assets/tracks/Scorpions_-_Send_Me_An_Angel_47852025.mp3',
              document.baseURI
            ).href
          ).then((r) => r.blob()),
        },
      ],
    });
    await webamp.renderWhenReady(el);
  }
}
