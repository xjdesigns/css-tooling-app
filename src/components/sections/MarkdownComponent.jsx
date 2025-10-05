import { Card } from '../card'

export const MarkdownComponent = () => {
  return (
    <div className="fn-app-markdown fn-grid-item">
      <div className="fn-card-title">Markdown Snippets</div>
      <Card>
        <div className="fn-table-container">
          <table className="fn-markdown-table">
            <thead>
              <tr>
                <th>Element</th>
                <th>Markdown</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Heading</td>
                <td>
                  <pre>
                    <code>
                      # H1
                      <br />
                      ## H2
                      <br />
                      ### H3
                    </code>
                  </pre>
                </td>
              </tr>
              <tr>
                <td>Bold</td>
                <td>
                  <pre>
                    <code>
                      **bold text**
                    </code>
                  </pre>
                </td>
              </tr>
              <tr>
                <td>Link</td>
                <td>
                  <pre>
                    <code>
                      [title](https://www.example.com)
                    </code>
                  </pre>
                </td>
              </tr>
              <tr>
                <td>Blockquote</td>
                <td>
                  <pre>
                    <code>
                      {'>'} blockquote
                    </code>
                  </pre>
                </td>
              </tr>
              <tr>
                <td>Image</td>
                <td>
                  <pre>
                    <code>
                      ![alt text](image.jpg)
                    </code>
                  </pre>
                </td>
              </tr>
              <tr>
                <td>Table</td>
                <td>
                  | Syntax | Description |
                  <br />
                  | ----------- | ----------- |
                  <br />
                  | Header | Title |
                  <br />
                  | Paragraph | Text |
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}