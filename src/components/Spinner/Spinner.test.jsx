import React from 'react';
import { render } from '@testing-library/react';
import Spinner from './Spinner';

describe('Component <Spinner />', () => {
  it('should render itself', () => {
    render(<Spinner />);
  });

  it('should have two div elements', () => {
    const { container } = render(<Spinner />);
    const wrapper = container.firstChild;
    expect(wrapper.tagName).toBe('DIV');
    expect(wrapper.children).toHaveLength(1);
    expect(wrapper.firstChild.tagName).toBe('DIV');
  });
});
