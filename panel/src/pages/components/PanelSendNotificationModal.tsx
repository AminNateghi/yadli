import React, { useState } from 'react';
import { Button, Checkbox, Form, Input, Modal } from 'antd';
import { showMessage } from '@utils/commonUtils';
import { usePanelSendNotificationToUsers } from '@services/userQuery';
import { PanelUserNotificationDto } from '@shared/dist';

interface Props {
  userId: string | null;
}

const PanelSendNotificationModal: React.FC<Props> = ({ userId }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm<PanelUserNotificationDto>();

  // queries
  const { mutate: sendNotification, isPending } = usePanelSendNotificationToUsers();

  const handleShowModal = () => {
    setIsModalOpen(true);
  };

  const handleClose = () => {
    form.resetFields();
    setIsModalOpen(false);
  };

  const handleOk = () => {
    form
      .validateFields()
      .then(values => {
        sendNotification(
          {
            ...values,
            userId: userId,
            sendToDisabledUser: userId ? false : values.sendToDisabledUser,
            sendToNotConfirmedUserEmail: userId ? false : values.sendToNotConfirmedUserEmail,
          },
          {
            onSuccess: res => {
              if (res) {
                showMessage({ status: 'success', content: 'Saved!' });
                form.resetFields();
                setIsModalOpen(false);
              } else {
                showMessage({ status: 'error', content: 'Error on save!' });
              }
            },
          }
        );
      })
      .catch(errorInfo => {
        console.error('Validation Failed:', errorInfo);
      });
  };

  return (
    <div>
      <Button
        size='small'
        color='blue'
        variant='outlined'
        onClick={handleShowModal}
      >
        {userId ? 'Message' : 'Send Message To All'}
      </Button>

      <Modal
        title='Send Notification'
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleClose}
        okButtonProps={{ loading: isPending }}
        okText='Submit'
        cancelText='Close'
        destroyOnHidden
        maskClosable={false}
      >
        <Form
          form={form}
          layout='vertical'
          disabled={isPending}
        >
          <Form.Item
            label='Title EN'
            name='titleEn'
            rules={[{ required: true, message: 'Required!' }]}
          >
            <Input dir='ltr' />
          </Form.Item>
          <Form.Item
            label='Message EN'
            name='contentEn'
            rules={[{ required: true, message: 'Required!' }]}
          >
            <Input.TextArea
              dir='ltr'
              rows={4}
            />
          </Form.Item>

          <Form.Item
            label='عنوان'
            name='titleFa'
            rules={[{ required: true, message: 'Required!' }]}
          >
            <Input dir='rtl' />
          </Form.Item>
          <Form.Item
            label='متن پیام'
            name='contentFa'
            rules={[{ required: true, message: 'Required!' }]}
          >
            <Input.TextArea
              dir='rtl'
              rows={4}
            />
          </Form.Item>

          {!userId && (
            <>
              <Form.Item name='sendToDisabledUser'>
                <Checkbox defaultChecked={false}>Send To Disabled User</Checkbox>
              </Form.Item>

              <Form.Item name='sendToNotConfirmedUserEmail'>
                <Checkbox defaultChecked={false}>Send To NotConfirmed User Email</Checkbox>
              </Form.Item>
            </>
          )}
        </Form>
      </Modal>
    </div>
  );
};

export default PanelSendNotificationModal;
