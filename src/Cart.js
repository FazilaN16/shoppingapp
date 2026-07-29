import React from 'react';

export class Cart extends React.Component {
  render() {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <table border="1" cellPadding="8" style={{ borderCollapse: 'collapse', textAlign: 'center' }}>
          <thead>
            <tr style={{ backgroundColor: '#f2f2f2' }}>
              <th style={{ color: 'green' }}>Name</th>
              <th style={{ color: 'green' }}>Price</th>
            </tr>
          </thead>
          <tbody>
            {this.props.item.map((item, index) => {
              return (
                <tr key={index}>
                  <td style={{ color: '#88a885' }}>{item.itemname}</td>
                  <td style={{ color: '#88a885' }}>{item.price}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    );
  }
}