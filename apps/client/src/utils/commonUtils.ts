import { message } from 'antd';

interface MessageResponse {
  status: 'info' | 'success' | 'error' | 'warning' | 'loading';
  content: string;
}
export const showMessage = (dataSource: MessageResponse) => {
  let duration: number;
  if (dataSource.status === 'success') {
    duration = 2;
  } else if (dataSource.status === 'error') {
    duration = 8;
  } else if (dataSource.status === 'info') {
    duration = 3;
  } else {
    duration = 5;
  }

  message.open({
    type: dataSource.status,
    content: dataSource.content,
    duration: duration,
  });
};
