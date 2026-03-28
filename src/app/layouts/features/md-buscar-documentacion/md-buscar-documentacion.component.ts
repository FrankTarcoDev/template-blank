import { Component, inject, signal } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { DocumentacionService } from '@layout/data-access/documentacion.service';
import { MdGenericoComponent } from 'ng-components-tsi';

@Component({
  selector: 'app-md-buscar-documentacion',
  imports: [MdGenericoComponent],
  templateUrl: './md-buscar-documentacion.component.html',
  styleUrl: './md-buscar-documentacion.component.scss'
})

export class MdBuscarDocumentacionComponent {

  private readonly documentacionService = inject(DocumentacionService)
  private readonly sanitizer = inject(DomSanitizer)

  title = 'Documentación sistema'

  selectedMarkdown = signal<SafeHtml | null>(null)
  error = signal<string | null>(null)

  async ngOnInit() {
    const loader = this.documentacionService.getDocumento()
    if (!loader) {
      this.error.set('No hay documentación disponible para el componente actual')
      return
    }
    try {
      const module = await loader()
      const md = module.default
      const html = this.parseMarkdown(md)
      this.selectedMarkdown.set(this.sanitizer.bypassSecurityTrustHtml(html))
    } catch (error) {
      this.error.set('No hay documentación disponible para el componente actual')
    }
  }


  async loadDocumentacion(doc: any) {
    if (!doc) return
    const module = await doc.load()
    const md = module.default
    const html = this.parseMarkdown(md)
    this.selectedMarkdown.set(this.sanitizer.bypassSecurityTrustHtml(html))
  }

  parseMarkdown(md: string): string {
    if (!md) return ''
    md = md
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
    md = md.replace(/```([\s\S]*?)```/g, (_match, code) => {
      return `<pre><code>${code}</code></pre>`
    })
    md = md.replace(/`([^`]+)`/g, (_match, content) => {
      return `<span style="color: #10b9b0; background-color: #e6f0f7; font-family: monospace; padding: 2px 4px; border-radius: 4px; font-weight: 500;">${content}</span>`
    })
    md = md
      .replace(/^###### (.*)$/gm, '<h6>$1</h6>')
      .replace(/^##### (.*)$/gm, '<h5>$1</h5>')
      .replace(/^#### (.*)$/gm, '<h4>$1</h4>')
      .replace(/^### (.*)$/gm, '<h3>$1</h3>')
      .replace(/^## (.*)$/gm, '<h2>$1</h2>')
      .replace(/^# (.*)$/gm, '<h1>$1</h1>')
    md = md.replace(/^---$/gm, '<hr />')
    md = md.replace(/^___$/gm, '<hr />')
    md = md.replace(/^> (.*)$/gm, '<blockquote>$1</blockquote>')
    md = md.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    md = md.replace(/\*(.*?)\*/g, '<em>$1</em>')
    md = md.replace(/!\[(.*?)\]\((.*?)\)/g, '<img alt="$1" src="$2" />')
    md = md.replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank">$1</a>')
    const lines = md.split('\n')
    let result = []
    let i = 0
    while (i < lines.length) {
      const line = lines[i]
      if (line.match(/^\d+\. /)) {
        let listItems = []
        let currentNumber = parseInt(line.match(/^\d+/)[0])
        while (i < lines.length && lines[i].match(/^\d+\. /)) {
          const mainContent = lines[i].replace(/^\d+\. /, '')
          let subItems = []
          let j = i + 1
          while (j < lines.length && lines[j].trim() === '') {
            j++
          }
          while (j < lines.length && lines[j].match(/^[ \t]+- /)) {
            const subContent = lines[j].replace(/^[ \t]+- /, '')
            subItems.push(`<li>${subContent}</li>`)
            j++
          }
          if (subItems.length > 0) {
            listItems.push(`<li>${mainContent}<ul>${subItems.join('')}</ul></li>`)
            i = j
          } else {
            listItems.push(`<li>${mainContent}</li>`)
            i++
          }
        }
        result.push(`<ol start="${currentNumber}">${listItems.join('')}</ol>`)
      }
      else if (line.match(/^- /)) {
        let listItems = []
        let currentIndent = 0
        const indentMatch = line.match(/^[ \t]*/)
        if (indentMatch) {
          currentIndent = indentMatch[0].length
        }
        while (i < lines.length) {
          const currentLine = lines[i]
          if (currentLine.trim() === '') {
            i++
            continue
          }
          if (currentLine.match(/^- /) || currentLine.match(/^[ \t]+- /)) {
            const thisIndentMatch = currentLine.match(/^[ \t]*/)
            const thisIndent = thisIndentMatch ? thisIndentMatch[0].length : 0
            if (thisIndent > currentIndent) {
              let subItems = []
              const subContent = currentLine.replace(/^[ \t]+- /, '')
              subItems.push(`<li>${subContent}</li>`)
              i++
              while (i < lines.length) {
                const nextLine = lines[i];
                if (nextLine.trim() === '') {
                  i++
                  continue
                }
                const nextIndentMatch = nextLine.match(/^[ \t]*/)
                const nextIndent = nextIndentMatch ? nextIndentMatch[0].length : 0
                if (nextLine.match(/^[ \t]+- /) && nextIndent === thisIndent) {
                  const nextSubContent = nextLine.replace(/^[ \t]+- /, '')
                  subItems.push(`<li>${nextSubContent}</li>`)
                  i++
                } else {
                  break
                }
              }
              if (listItems.length > 0) {
                const lastItem = listItems.pop()
                listItems.push(lastItem.replace('</li>', `<ul>${subItems.join('')}</ul></li>`))
              }
            } else {
              const content = currentLine.replace(/^- /, '')
              listItems.push(`<li>${content}</li>`)
              i++
            }
          } else {
            break
          }
        }
        if (listItems.length > 0) {
          result.push(`<ul>${listItems.join('')}</ul>`)
        }
      }
      else {
        result.push(line)
        i++
      }
    }
    md = result.join('\n')
    md = md.replace(/\|(.+)\|\n\|[-|\s]+\|\n((\|.*\|\n?)*)/g, (_match, header, body) => {
      const headers = header.split('|').filter(h => h.trim() !== '').map(h => `<th>${h.trim()}</th>`).join('')
      const rows = body.trim().split('\n').map(row => {
        const cols = row.split('|').filter(c => c.trim() !== '').map(c => `<td>${c.trim()}</td>`).join('')
        return `<tr>${cols}</tr>`
      }).join('')
      return `
    <table>
      <thead><tr>${headers}</tr></thead>
      <tbody>${rows}</tbody>
    </table>`
    })
    const blockElements = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'ul', 'ol', 'li', 'pre', 'blockquote', 'hr', 'table', 'p']
    const blockRegex = new RegExp(`^<(${blockElements.join('|')})`)
    const paragraphs = md.split('\n\n')
    md = paragraphs.map(para => {
      if (para.trim() && !blockRegex.test(para.trim()) && !para.trim().startsWith('<')) {
        return `<p>${para}</p>`
      }
      return para
    }).join('\n')
    return md
  }
}