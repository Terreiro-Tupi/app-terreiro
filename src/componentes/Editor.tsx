import { EditorContent, useEditor, type JSONContent } from '@tiptap/react'
import { Fragment, Slice, type ResolvedPos } from '@tiptap/pm/model'
import StarterKit from '@tiptap/starter-kit'
import { Button } from '@/components/ui/button'

// O título da página já é o h1: dentro do texto, os títulos começam no h2.
const extensoes = (editavel: boolean) => [
  StarterKit.configure({
    heading: { levels: [2, 3] },
    // Na edição, clicar num link posiciona o cursor em vez de abrir a página.
    link: { openOnClick: !editavel },
    ...(editavel ? {} : { trailingNode: false }),
  }),
]

/** Texto colado sem formatação (WhatsApp, Bloco de Notas): cada verso fica na sua linha e a linha em branco separa
 * as estrofes. O padrão do editor faz um parágrafo de cada linha e ignora as linhas em branco. */
function lerTextoColado(texto: string, contexto: ResolvedPos) {
  const { schema } = contexto.doc.type
  const estrofes = texto
    .replace(/\r\n?/g, '\n')
    .replace(/^\n+|\n+$/g, '')
    .split(/\n(?:[^\S\n]*\n)+/)
  const paragrafos = estrofes.map((estrofe) =>
    schema.nodes.paragraph.create(
      null,
      estrofe.split('\n').flatMap((verso, i) => [
        ...(i > 0 ? [schema.nodes.hardBreak.create()] : []),
        ...(verso ? [schema.text(verso, contexto.marks())] : []),
      ]),
    ),
  )
  return new Slice(Fragment.from(paragrafos), 1, 1)
}

type Props = {
  inicial: JSONContent | null
  aoMudar: (json: JSONContent, texto: string) => void
  rotuloId: string
}

export function EditorTexto({ inicial, aoMudar, rotuloId }: Props) {
  const editor = useEditor({
    extensions: extensoes(true),
    content: inicial,
    shouldRerenderOnTransaction: true,
    editorProps: {
      attributes: { role: 'textbox', 'aria-multiline': 'true', 'aria-labelledby': rotuloId },
      clipboardTextParser: lerTextoColado,
    },
    onUpdate: ({ editor }) => aoMudar(editor.getJSON(), editor.getText()),
  })
  if (!editor) return null

  const botao = (rotulo: string, ativo: boolean, acao: () => void) => (
    <Button type="button" size="sm" variant={ativo ? 'default' : 'outline'} aria-pressed={ativo} onClick={acao}>
      {rotulo}
    </Button>
  )

  return (
    <div className="rounded-lg border border-input focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50">
      <div className="flex flex-wrap gap-1 border-b p-2">
        {botao('Negrito', editor.isActive('bold'), () => editor.chain().focus().toggleBold().run())}
        {botao('Itálico', editor.isActive('italic'), () => editor.chain().focus().toggleItalic().run())}
        {botao('Título', editor.isActive('heading', { level: 2 }), () =>
          editor.chain().focus().toggleHeading({ level: 2 }).run(),
        )}
        {botao('Lista', editor.isActive('bulletList'), () => editor.chain().focus().toggleBulletList().run())}
        {botao('Numerada', editor.isActive('orderedList'), () => editor.chain().focus().toggleOrderedList().run())}
        {botao('Citação', editor.isActive('blockquote'), () => editor.chain().focus().toggleBlockquote().run())}
      </div>
      <EditorContent
        editor={editor}
        className="prose prose-neutral max-w-none p-3 [&_.ProseMirror>:first-child]:mt-0 [&_.ProseMirror]:min-h-48 [&_.ProseMirror]:outline-none"
      />
    </div>
  )
}

export function TextoLeitura({ conteudo }: { conteudo: JSONContent }) {
  const editor = useEditor({ extensions: extensoes(false), content: conteudo, editable: false })
  return <EditorContent editor={editor} className="prose prose-casa max-w-none lg:prose-lg [&_.ProseMirror>:first-child]:mt-0" />
}
