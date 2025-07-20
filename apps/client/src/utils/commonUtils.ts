import { message } from 'antd';

interface MessageResponse {
  status: 'info' | 'success' | 'error' | 'warning' | 'loading';
  content: string;
}
export const showMessage = (dataSource: MessageResponse) => {
  let duration = 3;
  if (dataSource.status === 'success') {
    duration = 2;
  } else if (dataSource.status === 'error') {
    duration = 8;
  } else if (dataSource.status === 'info') {
    duration = 3;
  } else if (dataSource.status === 'warning') {
    duration = 5;
  }

  const key = 'messageKey'
  message.open({
    key: key,
    type: dataSource.status,
    content: dataSource.content,
    duration: duration ?? 3,
    onClick: () => message.destroy(key),
  });
};
